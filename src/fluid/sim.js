/*
Fluid simulation adapted from WebGL Fluid Simulation by Pavel Dobryakov
https://github.com/PavelDoGreat/WebGL-Fluid-Simulation

MIT License

Copyright (c) 2017 Pavel Dobryakov

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Changes for NarcanNet: wrapped as a module with no globals; the control panel, sunrays, screenshot
capture, random splats and built-in pointer handling are removed; splats come from burst() and stir();
the dithering texture is generated here; the background is transparent, so the page shows through.
*/
import { FIRE } from './splash.js';

const QUALITY = {
  full: { sim: 128, dye: 1024, bloom: true },
  light: { sim: 64, dye: 512, bloom: false },
};

const CONFIG = {
  DENSITY_DISSIPATION: 0.3,
  VELOCITY_DISSIPATION: 0.2,
  PRESSURE: 0.8,
  PRESSURE_ITERATIONS: 20,
  CURL: 30,
  SPLAT_FORCE: 6000,
  BURST_STRENGTH: 0.8,
  STIR_STRENGTH: 0.15,
  // The invisible cursors' fire: brighter than a reader's own stirring.
  ROOM_STRENGTH: 0.32,
  BLOOM_ITERATIONS: 4,
  BLOOM_RESOLUTION: 256,
  BLOOM_INTENSITY: 0.25,
  BLOOM_THRESHOLD: 0.75,
  BLOOM_SOFT_KNEE: 0.7,
};

const BASE_VERTEX = `
  precision highp float;
  attribute vec2 aPosition;
  varying vec2 vUv; varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;
  uniform vec2 texelSize;
  void main () {
    vUv = aPosition * 0.5 + 0.5;
    vL = vUv - vec2(texelSize.x, 0.0);
    vR = vUv + vec2(texelSize.x, 0.0);
    vT = vUv + vec2(0.0, texelSize.y);
    vB = vUv - vec2(0.0, texelSize.y);
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }`;

const COPY = `
  precision mediump float; precision mediump sampler2D;
  varying highp vec2 vUv; uniform sampler2D uTexture;
  void main () { gl_FragColor = texture2D(uTexture, vUv); }`;

const CLEAR = `
  precision mediump float; precision mediump sampler2D;
  varying highp vec2 vUv; uniform sampler2D uTexture; uniform float value;
  void main () { gl_FragColor = value * texture2D(uTexture, vUv); }`;

const DISPLAY = `
  precision highp float; precision highp sampler2D;
  varying vec2 vUv; varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;
  uniform sampler2D uTexture; uniform sampler2D uBloom; uniform sampler2D uDithering;
  uniform vec2 ditherScale; uniform vec2 texelSize; uniform float soot;
  vec3 linearToGamma (vec3 color) {
    color = max(color, vec3(0));
    return max(1.055 * pow(color, vec3(0.416666667)) - 0.055, vec3(0));
  }
  void main () {
    vec3 c = texture2D(uTexture, vUv).rgb;
    vec3 lc = texture2D(uTexture, vL).rgb;
    vec3 rc = texture2D(uTexture, vR).rgb;
    vec3 tc = texture2D(uTexture, vT).rgb;
    vec3 bc = texture2D(uTexture, vB).rgb;
    float dx = length(rc) - length(lc);
    float dy = length(tc) - length(bc);
    vec3 n = normalize(vec3(dx, dy, length(texelSize)));
    float diffuse = clamp(dot(n, vec3(0.0, 0.0, 1.0)) + 0.7, 0.7, 1.0);
    c *= diffuse;
  #ifdef BLOOM
    vec3 bloom = texture2D(uBloom, vUv).rgb;
    float noise = texture2D(uDithering, vUv * ditherScale).r * 2.0 - 1.0;
    bloom += noise / 255.0;
    c += linearToGamma(bloom);
  #endif
    // Keep the hue when splats pile up, so overlapping orange stays orange instead of turning white.
    float peak = max(c.r, max(c.g, c.b));
    if (peak > 1.0) c /= peak;
    float a = max(c.r, max(c.g, c.b));
    // Where the fire is thickest it burns from deep orange to amber, so the blaze has depth instead of one flat colour.
    float heat = smoothstep(0.7, 3.2, peak);
    float crease = clamp(1.0 - (length(lc + rc + tc + bc) * 0.25 - length(texture2D(uTexture, vUv).rgb)) * 5.0, 0.6, 1.25);
    c = mix(c, mix(vec3(1.0, 0.30, 0.0), vec3(1.0, 0.56, 0.04), heat) * a * crease, min(1.0, soot * 1.8) * 0.8);
    // Black smoke: the thin wisps burn out to black first, the dense cores keep their fire.
    // Black has no brightness of its own, so the smoke is given cover to darken what is behind it.
    float wisp = 1.0 - smoothstep(0.12, 0.6, a);
    // At full soot even the cores go dark, so the darkest rooms read as black smoke lit from inside.
    c *= 1.0 - soot * mix(0.3 + 0.7 * wisp, 1.0, soot * soot * 0.85);
    // The hot cores burn a brighter orange against it, except where a room is nearly all smoke.
    float core = smoothstep(0.45, 0.95, a);
    c += vec3(0.42, 0.13, 0.0) * core * soot * (1.0 - smoothstep(0.6, 0.9, soot));
    a = min(1.0, a * (1.0 + 1.6 * soot));
  #ifdef BLOOM
    // A wide black smoke round the blaze.
    a = max(a, min(0.85, length(bloom) * 2.6) * soot);
  #endif
    c = min(c, vec3(a));
    gl_FragColor = vec4(c, a);
  }`;

const BLOOM_PREFILTER = `
  precision mediump float; precision mediump sampler2D;
  varying vec2 vUv; uniform sampler2D uTexture; uniform vec3 curve; uniform float threshold;
  void main () {
    vec3 c = texture2D(uTexture, vUv).rgb;
    float br = max(c.r, max(c.g, c.b));
    float rq = clamp(br - curve.x, 0.0, curve.y);
    rq = curve.z * rq * rq;
    c *= max(rq, br - threshold) / max(br, 0.0001);
    gl_FragColor = vec4(c, 0.0);
  }`;

const BLOOM_BLUR = `
  precision mediump float; precision mediump sampler2D;
  varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB; uniform sampler2D uTexture;
  void main () {
    vec4 sum = texture2D(uTexture, vL) + texture2D(uTexture, vR) + texture2D(uTexture, vT) + texture2D(uTexture, vB);
    gl_FragColor = sum * 0.25;
  }`;

const BLOOM_FINAL = `
  precision mediump float; precision mediump sampler2D;
  varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;
  uniform sampler2D uTexture; uniform float intensity;
  void main () {
    vec4 sum = texture2D(uTexture, vL) + texture2D(uTexture, vR) + texture2D(uTexture, vT) + texture2D(uTexture, vB);
    gl_FragColor = sum * 0.25 * intensity;
  }`;

const SPLAT = `
  precision highp float; precision highp sampler2D;
  varying vec2 vUv; uniform sampler2D uTarget; uniform float aspectRatio;
  uniform vec3 color; uniform vec2 point; uniform float radius;
  void main () {
    vec2 p = vUv - point.xy;
    p.x *= aspectRatio;
    vec3 splat = exp(-dot(p, p) / radius) * color;
    vec3 base = texture2D(uTarget, vUv).xyz;
    gl_FragColor = vec4(base + splat, 1.0);
  }`;

const ADVECTION = `
  precision highp float; precision highp sampler2D;
  varying vec2 vUv; uniform sampler2D uVelocity; uniform sampler2D uSource;
  uniform vec2 texelSize; uniform vec2 dyeTexelSize; uniform float dt; uniform float dissipation;
  vec4 bilerp (sampler2D sam, vec2 uv, vec2 tsize) {
    vec2 st = uv / tsize - 0.5;
    vec2 iuv = floor(st);
    vec2 fuv = fract(st);
    vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
    vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
    vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
    vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);
    return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
  }
  void main () {
  #ifdef MANUAL_FILTERING
    vec2 coord = vUv - dt * bilerp(uVelocity, vUv, texelSize).xy * texelSize;
    vec4 result = bilerp(uSource, coord, dyeTexelSize);
  #else
    vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
    vec4 result = texture2D(uSource, coord);
  #endif
    gl_FragColor = result / (1.0 + dissipation * dt);
  }`;

const DIVERGENCE = `
  precision mediump float; precision mediump sampler2D;
  varying highp vec2 vUv; varying highp vec2 vL; varying highp vec2 vR; varying highp vec2 vT; varying highp vec2 vB;
  uniform sampler2D uVelocity;
  void main () {
    float L = texture2D(uVelocity, vL).x;
    float R = texture2D(uVelocity, vR).x;
    float T = texture2D(uVelocity, vT).y;
    float B = texture2D(uVelocity, vB).y;
    vec2 C = texture2D(uVelocity, vUv).xy;
    if (vL.x < 0.0) { L = -C.x; }
    if (vR.x > 1.0) { R = -C.x; }
    if (vT.y > 1.0) { T = -C.y; }
    if (vB.y < 0.0) { B = -C.y; }
    gl_FragColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
  }`;

const CURL = `
  precision mediump float; precision mediump sampler2D;
  varying highp vec2 vUv; varying highp vec2 vL; varying highp vec2 vR; varying highp vec2 vT; varying highp vec2 vB;
  uniform sampler2D uVelocity;
  void main () {
    float L = texture2D(uVelocity, vL).y;
    float R = texture2D(uVelocity, vR).y;
    float T = texture2D(uVelocity, vT).x;
    float B = texture2D(uVelocity, vB).x;
    gl_FragColor = vec4(0.5 * (R - L - T + B), 0.0, 0.0, 1.0);
  }`;

const VORTICITY = `
  precision highp float; precision highp sampler2D;
  varying vec2 vUv; varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;
  uniform sampler2D uVelocity; uniform sampler2D uCurl; uniform float curl; uniform float dt;
  void main () {
    float L = texture2D(uCurl, vL).x;
    float R = texture2D(uCurl, vR).x;
    float T = texture2D(uCurl, vT).x;
    float B = texture2D(uCurl, vB).x;
    float C = texture2D(uCurl, vUv).x;
    vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
    force /= length(force) + 0.0001;
    force *= curl * C;
    force.y *= -1.0;
    vec2 velocity = texture2D(uVelocity, vUv).xy + force * dt;
    velocity = min(max(velocity, -1000.0), 1000.0);
    gl_FragColor = vec4(velocity, 0.0, 1.0);
  }`;

const PRESSURE = `
  precision mediump float; precision mediump sampler2D;
  varying highp vec2 vUv; varying highp vec2 vL; varying highp vec2 vR; varying highp vec2 vT; varying highp vec2 vB;
  uniform sampler2D uPressure; uniform sampler2D uDivergence;
  void main () {
    float L = texture2D(uPressure, vL).x;
    float R = texture2D(uPressure, vR).x;
    float T = texture2D(uPressure, vT).x;
    float B = texture2D(uPressure, vB).x;
    float divergence = texture2D(uDivergence, vUv).x;
    gl_FragColor = vec4((L + R + B + T - divergence) * 0.25, 0.0, 0.0, 1.0);
  }`;

const GRADIENT_SUBTRACT = `
  precision mediump float; precision mediump sampler2D;
  varying highp vec2 vUv; varying highp vec2 vL; varying highp vec2 vR; varying highp vec2 vT; varying highp vec2 vB;
  uniform sampler2D uPressure; uniform sampler2D uVelocity;
  void main () {
    float L = texture2D(uPressure, vL).x;
    float R = texture2D(uPressure, vR).x;
    float T = texture2D(uPressure, vT).x;
    float B = texture2D(uPressure, vB).x;
    vec2 velocity = texture2D(uVelocity, vUv).xy - vec2(R - L, T - B);
    gl_FragColor = vec4(velocity, 0.0, 1.0);
  }`;

function context(canvas) {
  const params = { alpha: true, depth: false, stencil: false, antialias: false, preserveDrawingBuffer: false, premultipliedAlpha: true };
  let gl = canvas.getContext('webgl2', params);
  const webgl2 = Boolean(gl);
  if (!gl) gl = canvas.getContext('webgl', params);
  if (!gl) throw new Error('No WebGL for the fluid.');

  let halfFloat, linear;
  if (webgl2) {
    gl.getExtension('EXT_color_buffer_float');
    linear = gl.getExtension('OES_texture_float_linear');
  } else {
    halfFloat = gl.getExtension('OES_texture_half_float');
    linear = gl.getExtension('OES_texture_half_float_linear');
    if (!halfFloat) throw new Error('No half-float textures for the fluid.');
  }
  const type = webgl2 ? gl.HALF_FLOAT : halfFloat.HALF_FLOAT_OES;

  const renderable = (internal, format) => {
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texImage2D(gl.TEXTURE_2D, 0, internal, 4, 4, 0, format, type, null);
    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    gl.deleteFramebuffer(fbo);
    gl.deleteTexture(texture);
    return ok;
  };
  const supported = (internal, format) => {
    if (renderable(internal, format)) return { internal, format };
    if (webgl2 && internal === gl.R16F) return supported(gl.RG16F, gl.RG);
    if (webgl2 && internal === gl.RG16F) return supported(gl.RGBA16F, gl.RGBA);
    return null;
  };
  const rgba = webgl2 ? supported(gl.RGBA16F, gl.RGBA) : supported(gl.RGBA, gl.RGBA);
  const rg = webgl2 ? supported(gl.RG16F, gl.RG) : supported(gl.RGBA, gl.RGBA);
  const r = webgl2 ? supported(gl.R16F, gl.RED) : supported(gl.RGBA, gl.RGBA);
  if (!rgba || !rg || !r) throw new Error('The fluid cannot render to half-float textures here.');
  return { gl, ext: { rgba, rg, r, type, linear: Boolean(linear) } };
}

/**
 * The fire burst. Rejects when this device cannot run it, so the page can fall back to the gel splatter.
 * Positions and sizes given to burst() and stir() are in page pixels of the canvas (y down).
 * `fade` is how fast the colour thins out; higher leaves less smoke behind.
 * `swirl` is how much it swirls; 0 lets it flow without spinning.
 */
export async function createFluid(canvas, { quality = 'full', fade = CONFIG.DENSITY_DISSIPATION, swirl = CONFIG.CURL } = {}) {
  const level = QUALITY[quality] ?? QUALITY.full;
  const { gl, ext } = context(canvas);
  const bloomOn = level.bloom && ext.linear;
  const dyeSize = ext.linear ? level.dye : Math.min(level.dye, 512);

  const failures = [];
  const compile = (type, source, keywords = []) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, keywords.map(k => `#define ${k}\n`).join('') + source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) failures.push(gl.getShaderInfoLog(shader));
    return shader;
  };
  const vertex = compile(gl.VERTEX_SHADER, BASE_VERTEX);
  const program = (source, keywords) => {
    const p = gl.createProgram();
    gl.attachShader(p, vertex);
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, source, keywords));
    gl.bindAttribLocation(p, 0, 'aPosition');
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) failures.push(gl.getProgramInfoLog(p));
    const uniforms = {};
    const count = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0;
    for (let i = 0; i < count; i++) {
      const name = gl.getActiveUniform(p, i).name;
      uniforms[name] = gl.getUniformLocation(p, name);
    }
    return { uniforms, bind: () => gl.useProgram(p) };
  };

  const copy = program(COPY), clear = program(CLEAR), splat = program(SPLAT);
  const advection = program(ADVECTION, ext.linear ? [] : ['MANUAL_FILTERING']);
  const divergenceP = program(DIVERGENCE), curlP = program(CURL), vorticity = program(VORTICITY);
  const pressureP = program(PRESSURE), gradient = program(GRADIENT_SUBTRACT);
  const prefilter = program(BLOOM_PREFILTER), bloomBlur = program(BLOOM_BLUR), bloomFinal = program(BLOOM_FINAL);
  const display = program(DISPLAY, bloomOn ? ['BLOOM'] : []);
  if (failures.length) throw new Error(`The fluid shaders did not compile: ${failures[0]}`);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.enableVertexAttribArray(0);

  const blit = (target, wipe = false) => {
    if (target) {
      gl.viewport(0, 0, target.width, target.height);
      gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
    } else {
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }
    if (wipe) {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
    }
    gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
  };

  const textures = [], framebuffers = [];
  const fbo = (w, h, { internal, format }, filter) => {
    gl.activeTexture(gl.TEXTURE0);
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, internal, w, h, 0, format, ext.type, null);
    const buffer = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    textures.push(texture);
    framebuffers.push(buffer);
    return {
      fbo: buffer, width: w, height: h, texelX: 1 / w, texelY: 1 / h,
      attach(id) { gl.activeTexture(gl.TEXTURE0 + id); gl.bindTexture(gl.TEXTURE_2D, texture); return id; },
    };
  };
  const double = (w, h, format, filter) => {
    let a = fbo(w, h, format, filter), b = fbo(w, h, format, filter);
    return {
      width: w, height: h, texelX: 1 / w, texelY: 1 / h,
      get read() { return a; }, get write() { return b; },
      swap() { [a, b] = [b, a]; },
    };
  };
  const release = () => {
    textures.splice(0).forEach(t => gl.deleteTexture(t));
    framebuffers.splice(0).forEach(f => gl.deleteFramebuffer(f));
  };

  // Gentle noise that stops the bloom from banding; made here instead of loaded from a file.
  const dither = (() => {
    const size = 64, data = new Uint8Array(size * size * 3);
    let seed = 1;
    for (let i = 0; i < data.length; i++) { seed = (seed * 16807) % 2147483647; data[i] = seed & 255; }
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, size, size, 0, gl.RGB, gl.UNSIGNED_BYTE, data);
    return { size, attach(id) { gl.activeTexture(gl.TEXTURE0 + id); gl.bindTexture(gl.TEXTURE_2D, texture); return id; }, texture };
  })();

  let dye, velocity, divergence, curl, pressure, bloom, blooms = [], view = { width: 1, height: 1 };

  const resolution = size => {
    let ratio = gl.drawingBufferWidth / gl.drawingBufferHeight;
    if (ratio < 1) ratio = 1 / ratio;
    const small = Math.round(size), large = Math.round(size * ratio);
    return gl.drawingBufferWidth > gl.drawingBufferHeight ? { width: large, height: small } : { width: small, height: large };
  };

  function buffers() {
    release();
    const sim = resolution(level.sim), dyeRes = resolution(dyeSize);
    const filter = ext.linear ? gl.LINEAR : gl.NEAREST;
    gl.disable(gl.BLEND);
    dye = double(dyeRes.width, dyeRes.height, ext.rgba, filter);
    velocity = double(sim.width, sim.height, ext.rg, filter);
    divergence = fbo(sim.width, sim.height, ext.r, gl.NEAREST);
    curl = fbo(sim.width, sim.height, ext.r, gl.NEAREST);
    pressure = double(sim.width, sim.height, ext.r, gl.NEAREST);
    blooms = [];
    if (bloomOn) {
      const res = resolution(CONFIG.BLOOM_RESOLUTION);
      bloom = fbo(res.width, res.height, ext.rgba, filter);
      for (let i = 0; i < CONFIG.BLOOM_ITERATIONS; i++) {
        const w = res.width >> (i + 1), h = res.height >> (i + 1);
        if (w < 2 || h < 2) break;
        blooms.push(fbo(w, h, ext.rgba, filter));
      }
    }
  }

  function splatAt(x, y, dx, dy, color, radius) {
    splat.bind();
    gl.uniform1i(splat.uniforms.uTarget, velocity.read.attach(0));
    gl.uniform1f(splat.uniforms.aspectRatio, canvas.width / canvas.height);
    gl.uniform2f(splat.uniforms.point, x, y);
    gl.uniform3f(splat.uniforms.color, dx, dy, 0);
    gl.uniform1f(splat.uniforms.radius, radius);
    blit(velocity.write);
    velocity.swap();
    gl.uniform1i(splat.uniforms.uTarget, dye.read.attach(0));
    gl.uniform3f(splat.uniforms.color, ...color);
    blit(dye.write);
    dye.swap();
  }

  function simulate(dt) {
    gl.disable(gl.BLEND);
    curlP.bind();
    gl.uniform2f(curlP.uniforms.texelSize, velocity.texelX, velocity.texelY);
    gl.uniform1i(curlP.uniforms.uVelocity, velocity.read.attach(0));
    blit(curl);

    vorticity.bind();
    gl.uniform2f(vorticity.uniforms.texelSize, velocity.texelX, velocity.texelY);
    gl.uniform1i(vorticity.uniforms.uVelocity, velocity.read.attach(0));
    gl.uniform1i(vorticity.uniforms.uCurl, curl.attach(1));
    gl.uniform1f(vorticity.uniforms.curl, swirl);
    gl.uniform1f(vorticity.uniforms.dt, dt);
    blit(velocity.write);
    velocity.swap();

    divergenceP.bind();
    gl.uniform2f(divergenceP.uniforms.texelSize, velocity.texelX, velocity.texelY);
    gl.uniform1i(divergenceP.uniforms.uVelocity, velocity.read.attach(0));
    blit(divergence);

    clear.bind();
    gl.uniform1i(clear.uniforms.uTexture, pressure.read.attach(0));
    gl.uniform1f(clear.uniforms.value, CONFIG.PRESSURE);
    blit(pressure.write);
    pressure.swap();

    pressureP.bind();
    gl.uniform2f(pressureP.uniforms.texelSize, velocity.texelX, velocity.texelY);
    gl.uniform1i(pressureP.uniforms.uDivergence, divergence.attach(0));
    for (let i = 0; i < CONFIG.PRESSURE_ITERATIONS; i++) {
      gl.uniform1i(pressureP.uniforms.uPressure, pressure.read.attach(1));
      blit(pressure.write);
      pressure.swap();
    }

    gradient.bind();
    gl.uniform2f(gradient.uniforms.texelSize, velocity.texelX, velocity.texelY);
    gl.uniform1i(gradient.uniforms.uPressure, pressure.read.attach(0));
    gl.uniform1i(gradient.uniforms.uVelocity, velocity.read.attach(1));
    blit(velocity.write);
    velocity.swap();

    advection.bind();
    gl.uniform2f(advection.uniforms.texelSize, velocity.texelX, velocity.texelY);
    if (!ext.linear) gl.uniform2f(advection.uniforms.dyeTexelSize, velocity.texelX, velocity.texelY);
    const id = velocity.read.attach(0);
    gl.uniform1i(advection.uniforms.uVelocity, id);
    gl.uniform1i(advection.uniforms.uSource, id);
    gl.uniform1f(advection.uniforms.dt, dt);
    gl.uniform1f(advection.uniforms.dissipation, CONFIG.VELOCITY_DISSIPATION);
    blit(velocity.write);
    velocity.swap();

    if (!ext.linear) gl.uniform2f(advection.uniforms.dyeTexelSize, dye.texelX, dye.texelY);
    gl.uniform1i(advection.uniforms.uVelocity, velocity.read.attach(0));
    gl.uniform1i(advection.uniforms.uSource, dye.read.attach(1));
    gl.uniform1f(advection.uniforms.dissipation, fade);
    blit(dye.write);
    dye.swap();
  }

  function applyBloom() {
    if (blooms.length < 2) return;
    let last = bloom;
    gl.disable(gl.BLEND);
    prefilter.bind();
    const knee = CONFIG.BLOOM_THRESHOLD * CONFIG.BLOOM_SOFT_KNEE + 0.0001;
    gl.uniform3f(prefilter.uniforms.curve, CONFIG.BLOOM_THRESHOLD - knee, knee * 2, 0.25 / knee);
    gl.uniform1f(prefilter.uniforms.threshold, CONFIG.BLOOM_THRESHOLD);
    gl.uniform1i(prefilter.uniforms.uTexture, dye.read.attach(0));
    blit(last);
    bloomBlur.bind();
    for (const next of blooms) {
      gl.uniform2f(bloomBlur.uniforms.texelSize, last.texelX, last.texelY);
      gl.uniform1i(bloomBlur.uniforms.uTexture, last.attach(0));
      blit(next);
      last = next;
    }
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.enable(gl.BLEND);
    for (let i = blooms.length - 2; i >= 0; i--) {
      gl.uniform2f(bloomBlur.uniforms.texelSize, last.texelX, last.texelY);
      gl.uniform1i(bloomBlur.uniforms.uTexture, last.attach(0));
      blit(blooms[i]);
      last = blooms[i];
    }
    gl.disable(gl.BLEND);
    bloomFinal.bind();
    gl.uniform2f(bloomFinal.uniforms.texelSize, last.texelX, last.texelY);
    gl.uniform1i(bloomFinal.uniforms.uTexture, last.attach(0));
    gl.uniform1f(bloomFinal.uniforms.intensity, CONFIG.BLOOM_INTENSITY);
    blit(bloom);
  }

  function draw() {
    if (bloomOn) applyBloom();
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.enable(gl.BLEND);
    display.bind();
    gl.uniform2f(display.uniforms.texelSize, 1 / gl.drawingBufferWidth, 1 / gl.drawingBufferHeight);
    gl.uniform1i(display.uniforms.uTexture, dye.read.attach(0));
    gl.uniform1f(display.uniforms.soot, soot);
    if (bloomOn) {
      gl.uniform1i(display.uniforms.uBloom, bloom.attach(1));
      gl.uniform1i(display.uniforms.uDithering, dither.attach(2));
      gl.uniform2f(display.uniforms.ditherScale, gl.drawingBufferWidth / dither.size, gl.drawingBufferHeight / dither.size);
    }
    blit(null);
  }

  const toTexture = (x, y) => [x / view.width, 1 - y / view.height];
  const toRadius = px => (px / view.height) ** 2;
  let stirColor = 0, soot = 0;
  const rim = [FIRE.orange, FIRE.rust, FIRE.ember];

  const fluid = {
    resize(next) {
      view = { width: Math.max(1, next.width), height: Math.max(1, next.height) };
      const width = Math.round(view.width), height = Math.round(view.height);
      if (canvas.width === width && canvas.height === height && dye) return;
      canvas.width = width;
      canvas.height = height;
      buffers();
      draw();
    },
    /** Fire the explosion: a list from burstPlan(). */
    burst(plan) {
      for (const s of plan) {
        const [x, y] = toTexture(s.x, s.y);
        splatAt(x, y, s.dx, -s.dy, s.color.map(c => c * CONFIG.BURST_STRENGTH * (s.strength ?? 1)), toRadius(s.radius));
      }
      draw();
    },
    /** A finger or cursor dragging through the fluid: position and movement in page pixels. */
    stir(x, y, dx, dy, { room = false } = {}) {
      const [u, v] = toTexture(x, y);
      const color = rim[stirColor++ % rim.length].map(c => c * (room ? CONFIG.ROOM_STRENGTH : CONFIG.STIR_STRENGTH));
      const force = CONFIG.SPLAT_FORCE;
      splatAt(u, v, (dx / view.width) * force, (-dy / view.height) * force, color, toRadius(Math.min(view.width, view.height) * 0.05));
    },
    /** How much of the fire shows as black smoke, 0..1. */
    smoke(amount) { soot = Math.min(1, Math.max(0, amount)); },
    step(seconds) {
      simulate(Math.min(Math.max(seconds, 0), 1 / 60));
      draw();
    },
    clear() {
      for (const target of [dye.read, dye.write, velocity.read, velocity.write, pressure.read, pressure.write]) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
      }
      draw();
    },
    dispose() {
      release();
      gl.deleteTexture(dither.texture);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };

  fluid.resize({ width: canvas.clientWidth || 1, height: canvas.clientHeight || 1 });
  return fluid;
}
