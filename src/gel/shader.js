import { colorConstants } from './colors.js';
import { MAX_DENTS } from './ripple.js';

export const MAX_BEADS = 24;

export const vertexShader = /* glsl */`
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

// Everything is measured in CSS pixels with y pointing down, like the page.
export const fragmentShader = /* glsl */`
precision highp float;
precision highp sampler2D;

uniform vec2 uView;
uniform float uPixelRatio, uTime, uGloss, uHalo, uSplit, uMove;
uniform vec3 uDisc;
uniform vec4 uDrop;
uniform float uDropShape, uSkin, uRim, uBlend, uUnit, uOpening;
uniform vec2 uPinch;
uniform vec4 uNeck;
uniform float uNeckR;
uniform vec3 uBeads[${MAX_BEADS}];
uniform vec2 uTails[${MAX_BEADS}];
uniform int uBeadCount;
uniform vec4 uFlood;
uniform vec3 uFigure;
uniform int uChapter;
uniform float uMorph, uDistortion;
uniform vec4 uDents[${MAX_DENTS}];
uniform int uDentCount;
uniform sampler2D tDrop, tOne, tTwo, tThree, tFour, pOne, pTwo, pThree, pFour;

out vec4 outColor;

${colorConstants}

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}

// ---------- shapes ----------

/* x: figure, y: props. Distances in texture-box widths. */
vec2 texShape(sampler2D t, vec2 p, vec3 box) {
  vec2 uv = (p - box.xy) / box.z + 0.5;
  vec2 c = clamp(uv, 0.004, 0.996);
  return (texture(t, c).rg + length(uv - c)) * box.z;
}

/* Turns the part of the picture near 'part' about the joint 'pivot' by angle a, fading out by 'reach'. */
vec2 swing(vec2 uv, vec2 pivot, vec2 part, float reach, float a) {
  float w = 1.0 - smoothstep(reach * 0.55, reach, length(uv - part));
  float s = sin(a * w), k = cos(a * w);
  vec2 d = uv - pivot;
  return pivot + vec2(k * d.x + s * d.y, -s * d.x + k * d.y);
}

/* The people are never quite still: each one breathes, and moves the way their moment asks. */
vec2 alive(int c, vec2 uv) {
  if (uMove < 0.5 || c > 4) return uv;
  float t = uTime;
  if (c <= 1) {
    // Laid back in the chair: breathing, a foot keeping time, fingers drumming on the knee.
    uv.y += 0.005 * sin(t * 1.4) * (1.0 - smoothstep(0.06, 0.13, length(uv - vec2(0.39, 0.61))));
    uv = swing(uv, vec2(0.83, 0.73), vec2(0.9, 0.71), 0.11, 0.13 * sin(t * 2.3));
    uv = swing(uv, vec2(0.55, 0.53), vec2(0.6, 0.52), 0.07, 0.06 * sin(t * 4.0));
    uv = swing(uv, vec2(0.27, 0.53), vec2(0.21, 0.45), 0.12, 0.035 * sin(t * 0.9));
  } else if (c == 2) {
    // Nodding off against the wall, the hand hanging loose.
    uv = swing(uv, vec2(0.43, 0.53), vec2(0.49, 0.46), 0.14, 0.06 * sin(t * 0.6) - 0.02);
    uv = swing(uv, vec2(0.7, 0.665), vec2(0.73, 0.7), 0.075, 0.14 * sin(t * 1.2));
    uv.x += 0.004 * sin(t * 1.3) * (1.0 - smoothstep(0.08, 0.15, length(uv - vec2(0.31, 0.68))));
  } else if (c == 3) {
    // Rocking on the bench, head in hand, a heel bouncing.
    uv = swing(uv, vec2(0.4, 0.66), vec2(0.5, 0.45), 0.3, 0.025 * sin(t * 1.1));
    uv = swing(uv, vec2(0.7, 0.92), vec2(0.6, 0.89), 0.075, 0.06 * max(0.0, sin(t * 3.2)));
  } else {
    // Running: arms and legs swing against each other, the body bobs.
    float r = sin(t * 4.6);
    uv = swing(uv, vec2(0.59, 0.285), vec2(0.74, 0.33), 0.17, 0.1 * r);
    uv = swing(uv, vec2(0.54, 0.29), vec2(0.37, 0.4), 0.16, 0.1 * r);
    uv = swing(uv, vec2(0.5, 0.53), vec2(0.68, 0.74), 0.22, 0.05 * r);
    uv = swing(uv, vec2(0.49, 0.53), vec2(0.24, 0.7), 0.25, -0.04 * r);
    uv.y += 0.006 * abs(sin(t * 4.6)) * (1.0 - smoothstep(0.3, 0.45, length(uv - vec2(0.55, 0.35))));
  }
  return uv;
}

/* How far the person has moved at this pixel, worked out once and used for the shape and the clothes alike. */
vec2 gMove = vec2(0.0);

vec2 chapterShape(int c, vec2 p) {
  vec2 d;
  if (c <= 1) d = texShape(tOne, p, uFigure);
  else if (c == 2) d = texShape(tTwo, p, uFigure);
  else if (c == 3) d = texShape(tThree, p, uFigure);
  else if (c == 4) d = texShape(tFour, p, uFigure);
  else d = texShape(tDrop, p, uFigure);
  return d;
}

/* The clothes of chapter c's figure at p: premultiplied colour, and how much of the body they cover. */
vec4 paintAt(int c, vec2 p) {
  vec2 uv = (p + gMove - uFigure.xy) / uFigure.z + 0.5;
  if (c > 4 || any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return vec4(0.0);
  vec4 t;
  if (c <= 1) t = texture(pOne, uv);
  else if (c == 2) t = texture(pTwo, uv);
  else if (c == 3) t = texture(pThree, uv);
  else t = texture(pFour, uv);
  // Clothes are lit like the room: dim in the dark street, full in the bright ones.
  float light = c == 2 ? 0.62 : c == 3 ? 0.85 : 1.0;
  return vec4(t.rgb * light, t.a);
}

float ellipse(vec2 p, vec2 r) {
  float a = length(p / r), b = length(p / (r * r));
  return b < 1e-6 ? -min(r.x, r.y) : a * (a - 1.0) / b;
}

float dentAt(vec2 p) {
  float h = 0.0;
  for (int i = 0; i < ${MAX_DENTS}; i++) {
    if (i >= uDentCount) break;
    vec4 d = uDents[i];
    float r = length(p - d.xy), spread = 34.0 + 190.0 * d.w;
    h += d.z * exp(-r * r / (2.0 * spread * spread)) * cos(r / 22.0 - d.w * 5.0);
  }
  return h;
}

float dropField(vec2 p) {
  // The rim grips the gel as it passes, giving it a waist.
  float grip = uPinch.y * exp(-pow((p.y - uPinch.x) / (uUnit * 0.42), 2.0));
  vec2 q = vec2((p.x - uDrop.x) / (1.0 - grip), p.y - uDrop.y);
  float d = ellipse(q, uDrop.zw) * (1.0 - grip * 0.6);
  if (uDropShape > 0.0) {
    // The logo artwork's box is centered 28 logo units above the drop's bulb.
    float size = uUnit * 400.0 / 78.0;
    float logo = texShape(tDrop, p, vec3(uDrop.x, uDrop.y - uUnit * 28.0 / 78.0, size)).x;
    d = mix(d, logo, uDropShape);
  }
  return d;
}

float limeField(vec2 p) {
  float d = dropField(p);
  if (uNeckR > 0.0) {
    vec2 a = p - uNeck.xy, b = uNeck.zw - uNeck.xy;
    float h = clamp(dot(a, b) / max(dot(b, b), 1.0), 0.0, 1.0);
    float thin = uNeckR * (1.0 - 0.45 * sin(3.14159 * h));
    d = smin(d, length(a - b * h) - thin, uBlend * 0.6);
  }
  for (int i = 0; i < ${MAX_BEADS}; i++) {
    if (i >= uBeadCount) break;
    if (uBeads[i].z > 0.5) {
      vec2 a = p - uBeads[i].xy, b = uTails[i] - uBeads[i].xy;
      float h = clamp(dot(a, b) / max(dot(b, b), 1.0), 0.0, 1.0);
      // Only a strand clearly longer than its bead gets a thin middle.
      float strung = smoothstep(1.0, 3.5, length(b) / uBeads[i].z);
      float r = uBeads[i].z * mix(1.0, mix(1.0, 0.3, smoothstep(0.0, 0.5, h)) * (1.0 + 1.6 * h * h * h), strung);
      d = smin(d, length(a - b * h) - r, uBlend);
    }
  }
  if (uFlood.z > 0.0) {
    vec2 q = p - uFlood.xy;
    float r = length(q), a = atan(q.x, -q.y);
    float shape = 0.075 * sin(a * 5.0 + 1.0) + 0.03 * sin(a * 9.0 + 0.4);
    float lobes = shape * min(uFlood.z, uView.y * 0.6);
    float front = r - uFlood.z - lobes;
    d = smin(d, front, uBlend * 1.6);
    if (uFlood.w > 0.0) d = max(d, uFlood.w + shape * 1.2 * min(uFlood.w, uView.y * 0.6) - r);
  }
  return d + dentAt(p) * 9.0;
}

float discField(vec2 p) {
  vec2 q = p - uDisc.xy;
  float r = length(q);
  float low = pow(max(q.y / max(r, 1.0), 0.0), 10.0);
  float d = r - uDisc.z - low * uRim * uUnit * 0.5;
  if (uSkin > -uUnit) d = smin(d, dropField(p) - uSkin, uUnit * 0.45);
  return d + dentAt(p) * 5.0 * uGloss;
}

// ---------- light ----------

vec3 gel(vec3 base, vec3 edge, float d, vec2 grad, float bevel, vec2 p, float gloss) {
  float t = clamp(-d / bevel, 0.0, 1.0);
  float slope = (1.0 - t) * (1.0 - t);
  vec2 e = vec2(1.5, 0.0);
  float h = dentAt(p);
  vec2 dent = vec2(dentAt(p + e.xy) - h, dentAt(p + e.yx) - h) / e.x;
  vec3 n = normalize(vec3(grad * slope * 1.5 + dent * 14.0, 1.0));
  vec3 key = normalize(vec3(-0.45, -0.75, 0.62)), back = normalize(vec3(0.6, 0.7, 0.35));
  float lit = dot(n, key);
  // Color deepens where light travels along the edge, as it does in jelly.
  vec3 deep = base * mix(base, vec3(1.0), 0.25) * vec3(0.86, 0.95, 0.70);
  vec3 c = mix(deep, base, smoothstep(0.0, 0.85, t)) * (0.82 + 0.30 * lit);
  // Light scattered inside: brighter where the gel is thin, on the side away from the key.
  c += edge * pow(max(dot(n, back), 0.0), 2.0) * slope * 0.42;
  float spec = pow(max(reflect(-key, n).z, 0.0), 46.0);
  float sheen = pow(max(reflect(-back, n).z, 0.0), 22.0) * 0.25;
  c += vec3(1.0, 1.0, 0.96) * (spec * 0.95 + sheen) * min(1.0, slope * 3.0 + length(dent) * 8.0);
  return mix(base, c, gloss);
}

float cover(float d) { return clamp(0.5 - d * uPixelRatio, 0.0, 1.0); }

vec3 grain(vec3 c, vec2 p, float amount) {
  vec2 cell = floor(p);
  float a = hash(cell), b = hash(cell + 71.7);
  c *= 1.0 - amount * 0.55 * a * a;
  return c + amount * 0.30 * b * b * b;
}

vec3 ground(vec2 p) {
  vec2 uv = p / uView;
  vec3 c = GROUND * mix(1.75, 1.05, (uv.x + uv.y) * 0.5);
  return grain(c, p, 0.5);
}

// ---------- the world inside the splatter ----------

void palette(int c, out vec3 back, out vec3 figure, out vec3 prop) {
  // 1 the dentist: a bright orange room and a white figure. 2 the street. 3 fentanyl. The clothes come from paintAt.
  if (c <= 1)      { back = mix(ORANGE, FLAME, 0.12);    figure = vec3(1.0, 0.98, 0.94); prop = mix(EMBER, INK, 0.28); }
  else if (c == 2) { back = mix(INK, GROUND, 0.45);      figure = mix(LIME, INK, 0.42);  prop = mix(EMBER, INK, 0.35); }
  else if (c == 3) { back = mix(INK, EMBER, 0.24);       figure = LIME;                  prop = ORANGE; }
  else if (c == 4) { back = ORANGE;                      figure = LIME;                  prop = EMBER; }
  else             { back = mix(ORANGE, EMBER, 0.35);    figure = LIME;                  prop = EMBER; }
}

vec3 backdrop(int c, vec3 back, vec2 p) {
  float glow = exp(-pow(length((p - uFigure.xy) / uFigure.z), 2.0) * 3.2);
  if (c <= 1) return mix(back * 0.9, vec3(1.0, 0.62, 0.22), glow);
  if (c == 2) return back + LIME * glow * 0.10;
  if (c == 3) return back + EMBER * glow * 0.34;
  if (c == 4) return mix(back, vec3(1.0, 0.46, 0.10), glow * 0.55);
  vec2 q = (p - uDisc.xy) / uDisc.z;
  return mix(ORANGE, EMBER, clamp((q.x + q.y) * 0.25 + 0.5, 0.0, 1.0));
}

vec2 worldField(vec2 p) {
  int c = clamp(uChapter, 1, 5);
  // The person moves; the warp fades out a little way from each moving part, so the room barely does.
  p += gMove;
  vec2 d;
  if (uMorph <= 0.0) {
    d = chapterShape(c, p);
  } else {
    // Strands are pulled upward, like film running backward.
    float pull = sin(3.14159 * uMorph);
    float strand = noise(vec2(p.x / uFigure.z * 5.0, float(c) * 7.0));
    vec2 q = p + vec2(0.0, pull * uFigure.z * (0.05 + 0.34 * strand));
    vec2 r = p - vec2(0.0, (1.0 - uMorph) * pull * uFigure.z * 0.2 * strand);
    vec2 from = chapterShape(c, q), to = chapterShape(c + 1, r);
    d.x = mix(from.x, to.x, smoothstep(0.0, 1.0, uMorph)) - pull * uFigure.z * 0.045;
    // Props melt away before the next ones swell up; blending them would leave shards.
    d.y = min(from.y + uFigure.z * 0.36 * smoothstep(0.0, 0.5, uMorph), to.y + uFigure.z * 0.36 * smoothstep(1.0, 0.5, uMorph));
  }
  return d + dentAt(p) * 6.0;
}

vec3 world(vec2 p) {
  int c = max(uChapter, 1), next = min(c + 1, 5);
  vec2 uv = (p - uFigure.xy) / uFigure.z + 0.5;
  gMove = (alive(c, uv) - uv) * uFigure.z;
  vec3 b0, f0, p0, b1, f1, p1;
  palette(c, b0, f0, p0);
  vec3 back = backdrop(c, b0, p), edge = ORANGE;
  if (c == 4) back = mix(back, backdrop(5, b0, p), smoothstep(0.0, 1.0, uMorph));

  if (uMorph > 0.0 && c < 4) {
    palette(next, b1, f1, p1);
    // The next world rises as a liquid front.
    float wave = (noise(vec2(p.x / uView.x * 5.0, uMorph * 2.0)) - 0.5) * 0.3 + 0.03 * sin(p.x / uView.x * 21.0);
    float front = (p.y / uView.y - mix(1.25, -0.25, uMorph) - wave) * uView.y;
    float k = smoothstep(-1.0, 1.0, front);
    back = mix(back, backdrop(next, b1, p), k);
    back += ORANGE * 0.35 * exp(-abs(front) / 16.0);
    f0 = mix(f0, f1, k);
    p0 = mix(p0, p1, k);
  }

  // The clothes ride on the figure, so they are pulled along with it while one room becomes the next.
  vec4 clothes = paintAt(c, p);
  if (uMorph > 0.0) {
    float pull = sin(3.14159 * uMorph);
    float strand = noise(vec2(p.x / uFigure.z * 5.0, float(c) * 7.0));
    vec2 q = p + vec2(0.0, pull * uFigure.z * (0.05 + 0.34 * strand));
    vec2 r = p - vec2(0.0, (1.0 - uMorph) * pull * uFigure.z * 0.2 * strand);
    clothes = mix(paintAt(c, q), paintAt(c + 1, r), smoothstep(0.3, 0.7, uMorph));
  }
  f0 = f0 * (1.0 - clothes.a) + clothes.rgb;

  float o = max(2.5, uFigure.z / 190.0);
  vec2 d = worldField(p), dx = worldField(p + vec2(o, 0)), dy = worldField(p + vec2(0, o));
  float bevel = uFigure.z * 0.035;
  float gloss = uChapter == 5 ? uGloss : 1.0;

  vec3 col = back;
  if (d.y < 2.0) col = mix(col, gel(p0, vec3(1.0, 0.62, 0.25), d.y, vec2(dx.y - d.y, dy.y - d.y) / o, bevel * 0.5, p, 0.8), cover(d.y));
  float shade = exp(-max(d.x, 0.0) / (uFigure.z * 0.03)) * 0.22 * gloss;
  col *= 1.0 - shade * step(0.0, d.x);
  if (d.x < 2.0) col = mix(col, gel(f0, edge, d.x, vec2(dx.x - d.x, dy.x - d.x) / o, bevel, p, gloss), cover(d.x));
  return col;
}

vec3 worldView(vec2 p) {
  float w = uDistortion, s = min(uView.x, uView.y);
  vec2 q = p / s * 2.6;
  vec2 warp = vec2(noise(q + vec2(0.0, uTime * 0.16)), noise(q + vec2(9.2, -uTime * 0.13))) - 0.5;
  vec2 at = p + warp * s * 0.07 * w;
  vec3 c = world(at);
  if (uSplit * w > 0.001) {
    float shift = s * 0.005 * w * uSplit;
    c.r = world(at + vec2(shift, 0.0)).r;
    c.b = world(at - vec2(shift, 0.0)).b;
  }
  float grey = dot(c, vec3(0.3, 0.59, 0.11));
  return mix(c, vec3(grey), 0.45 * w * w);
}

// ---------- everything ----------

void main() {
  vec2 p = vec2(gl_FragCoord.x, 0.0) / uPixelRatio;
  p.y = uView.y - gl_FragCoord.y / uPixelRatio;
  vec3 col;

  if (uOpening > 0.5) {
    col = ground(p);
    float halo = length(p - uDisc.xy) - uHalo;
    col = mix(col, grain(vec3(1.0, 0.353, 0.0), p, 0.62), cover(halo) * step(uDisc.z + 1.0, uHalo));

    float o = 2.0;
    float d = discField(p);
    if (d < 2.0) {
      vec2 g = vec2(discField(p + vec2(o, 0)) - d, discField(p + vec2(0, o)) - d) / o;
      vec2 q = (p - uDisc.xy) / uDisc.z;
      vec3 base = mix(ORANGE, EMBER, clamp((q.x + q.y) * 0.25 + 0.5, 0.0, 1.0));
      col = mix(col, gel(base, vec3(1.0, 0.75, 0.4), d, g, uUnit * 0.34, p, uGloss), cover(d));
    }

    d = limeField(p);
    vec2 g = vec2(limeField(p + vec2(o, 0)) - d, limeField(p + vec2(0, o)) - d) / o;
    float bevel = uUnit * 0.7;
    if (uFlood.w > 0.0) {
      // Looking through the opening; the gel's inner edge bends the view.
      float inside = length(p - uFlood.xy) - uFlood.w;
      if (inside < uUnit) {
        float lens = exp(-max(d, 0.0) / (uUnit * 1.6));
        vec3 seen = worldView(p + g * lens * uUnit * 1.1);
        col = mix(col, seen, smoothstep(uUnit, 0.0, inside));
      }
    }
    if (d < 2.0) {
      float t = clamp(-d / bevel, 0.0, 1.0);
      // The drop is fire orange, a shade hotter than the disc, with an ember rim.
      vec3 body = gel(DROP, EMBER, d, g, bevel, p, uGloss);
      // Slightly see-through where it is thin.
      body = mix(body, body * (0.45 + 0.9 * col), (0.18 + 0.42 * (1.0 - t)) * uGloss);
      // A soft pool of light gathers low in the body.
      body += FLAME * 0.16 * smoothstep(0.2, 0.9, g.y) * t * (1.0 - t) * 4.0 * uGloss;
      col = mix(col, body, cover(d));
    }
  } else if (uChapter == 5) {
    float d = length(p - uDisc.xy) - uDisc.z;
    col = ground(p);
    if (d < 2.0) {
      vec3 inner = world(p);
      float rim = exp(d / (uUnit * 0.12)) * uGloss;
      col = mix(col, inner + vec3(1.0, 0.7, 0.4) * rim * 0.3, cover(d));
    }
  } else {
    col = worldView(p);
  }

  col = grain(col, p + 13.0, uOpening > 0.5 ? 0.03 : 0.10);
  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;
