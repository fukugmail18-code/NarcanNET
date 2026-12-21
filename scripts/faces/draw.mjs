/**
 * Draws the faces of the memorial board and of the people saying goodbye, as engravings: node scripts/faces/draw.mjs
 * Nobody here is real. Each face is a sculpted form (a distance field) with its own proportions, lit and then cut into
 * lines like a banknote portrait. Results: public/memorial/l1..l8.webp (the lost) and g1..g8.webp (saying goodbye).
 */
import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';

const FRAG = `#version 300 es
precision highp float; out vec4 o; uniform vec2 R; uniform float seed, wide, jaw, nose, lips, hair, dark, shut, smile, young; uniform vec2 turn; uniform float candle;
float h1(vec3 p){ p = fract(p*.3183099+.1); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float n3(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z); }
float smin(float a,float b,float k){ float h=clamp(.5+.5*(b-a)/k,0.,1.); return mix(b,a,h)-k*h*(1.-h); }
float smax(float a,float b,float k){ return -smin(-a,-b,k); }
float ell(vec3 p,vec3 r){ float k0=length(p/r),k1=length(p/(r*r)); return k0*(k0-1.)/k1; }
float cap(vec3 p,vec3 a,vec3 b,float r){ vec3 q=p-a,d=b-a; return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r; }
mat2 rot(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }
vec3 toHead(vec3 p){ p.y+=.75; p.yz=rot(turn.y)*p.yz; p.y-=.75; p.xz=rot(turn.x)*p.xz; return p; }
float EY(){ return mix(.1,.03,young); }
float skin(vec3 p){
  vec3 q=vec3(abs(p.x)/wide,p.yz);
  float d=ell(q-vec3(0,.2,-.06),vec3(.74,.9,.88));
  d=smin(d,ell(q-vec3(0,-.42,.16),vec3(.5*jaw,.5,.6)),.34);
  d=smin(d,ell(q-vec3(0,-.78,.52),vec3(.17*jaw,.12,.15)),.2);                       // chin
  d=smin(d,ell(q-vec3(.4,-.13,.5),vec3(.2,.16,.2)),.2);                             // cheekbone
  d=smin(d,cap(q,vec3(.13,.3+EY()-.1,.8),vec3(.45,.27+EY()-.1,.58),.055),.13);      // brow
  d=smax(d,-(length((q-vec3(.29,EY(),.95))*vec3(.9,1.25,1.))-.17),.14);             // socket
  float nl=.32+nose*.05; float n=cap(q,vec3(0,.16,.77),vec3(0,-nl+.1,.95),.055);
  n=smin(n,length(q-vec3(0,-nl+.09,.965))-(.088+nose*.012),.09); n=smin(n,length((q-vec3(.095+nose*.012,-nl+.06,.86))*vec3(1,1.1,1))-(.058+nose*.008),.05);
  d=smin(d,n,.09);
  d=smax(d,-(length((q-vec3(.05,-nl-.005,.93))*vec3(1,1.5,1.))-.026),.03);           // nostril
  float cy=smile*q.x*q.x*1.1; vec3 m=q-vec3(0,-.5+cy,.0);
  d=smin(d,ell(m-vec3(0,.0,.6),vec3(.26,.2,.17)),.2);
  d=smin(d,ell(m-vec3(.05,.03,.772-q.x*q.x*.95),vec3(.155,.03+lips*.012,.05)),.03); // upper lip
  d=smin(d,ell(m-vec3(0,-.052,.757-q.x*q.x*.95),vec3(.145,.036+lips*.016,.055)),.035);    // lower lip
  d=smax(d,-(length(vec3(max(q.x-.2,0.),m.y+.006,q.z-.81+q.x*q.x*.95))-.014),.02); // between them
  d=smin(d,ell(q-vec3(.76,.03,-.1),vec3(.07,.19,.13)),.05); d=smax(d,-ell(q-vec3(.83,.05,-.05),vec3(.035,.11,.07)),.04);
  return d;
}
float body(vec3 p){ float d=cap(p,vec3(0,-.6,-.12),vec3(0,-1.5,-.24),.43); vec3 q=vec3(abs(p.x),p.yz); d=smin(d,cap(q,vec3(.2,-1.5,-.28),vec3(1.05,-1.78,-.3),.32),.34); return smin(d,ell(p-vec3(0,-2.4,-.2),vec3(1.25,.8,.55)),.2); }
float hairs(vec3 p){
  vec3 q=vec3(abs(p.x)/wide,p.yz); float rough=n3(p*vec3(26.,9.,26.))*.05+n3(p*7.)*.09, line=.8+(n3(p*vec3(30.,6.,30.))-.5)*.1-.1*(1.-smoothstep(0.,.3,abs(p.x-.18)))*0.-.12*smoothstep(.2,.6,q.x)-1.*smoothstep(.55,.74,q.x);
  if(hair<.5){ float d=ell(q-vec3(0,.24,-.08),vec3(.78,.94,.92))-rough*.8; return smax(d,-(q.y-line+max(0.,-(q.z-.1))*1.3-.0),.05); }                    // short
  if(hair<1.5){ float d=ell(q-vec3(0,.26,-.1),vec3(.84,.96,.95))-rough; d=smax(d,-(q.y-line+max(0.,-(q.z-.2))*3.-.02),.05);
    float s=cap(q,vec3(.78,.35,-.05),vec3(.84,-1.35,.1),.2)+(n3(p*vec3(16.,1.6,16.))-.5)*.12; s=smin(s,cap(q,vec3(.45,.1,-.65),vec3(.55,-1.3,-.5),.4),.2); return smin(d,s,.14); }  // long
  if(hair<2.5){ float d=length((q-vec3(0,.52,-.2))*vec3(.92,1.,1.))-.98+(n3(p*9.)-.5)*.17+(n3(p*21.)-.5)*.06; return smax(d,-(q.y-line+.08+max(0.,-(q.z-.25))*2.),.09); }           // curls
  if(hair<3.5){ float d=ell(q-vec3(0,.22,-.08),vec3(.8,.96,.95))-.03-.012*sin(atan(p.x,p.z)*60.); d=smax(d,-(q.y-.44+max(0.,-(q.z+.1))*.3),.03); return smin(d,smax(ell(q-vec3(0,.22,-.08),vec3(.85,1.,1.))-.03,abs(q.y-.5+max(0.,-(q.z+.1))*.28)-.1,.04),.02); } // knit hat
  float d=ell(q-vec3(0,.24,-.08),vec3(.78,.94,.92))-rough*.7; d=smax(d,-(q.y-line+max(0.,-(q.z-.1))*1.3),.05); return smin(d,length(p-vec3(0,1.12,-.5))-.34+(n3(p*8.)-.5)*.1,.08);      // tied up
}
float eye(vec3 p){ vec3 q=vec3(abs(p.x)/wide,p.yz); return length(q-vec3(.29,EY(),.61))-.15; }
float lid(vec3 p){ vec3 q=vec3(abs(p.x)/wide,p.yz)-vec3(.29,EY(),.61); float d=length(q)-.168; float gap=mix(.04,-.02,shut)*(1.-smoothstep(.06,.16,abs(q.x+.01))); return smax(d,-(length(vec3(q.x*.42,q.y+mix(-.006,.05,shut),0.))-gap),.012); }
vec2 map(vec3 p0){
  vec3 p=toHead(p0); float s=smin(skin(p),lid(p),.03), b=body(p0); vec2 r=vec2(smin(s,b,.12),b<s+.02&&p0.y<-1.3+abs(p0.x)*.3?3.:1.);
  float e=eye(p); if(e<r.x) r=vec2(e,2.); float h=hairs(p); if(h<r.x) r=vec2(h,4.); return r; }
vec3 nor(vec3 p){ vec2 e=vec2(.0016,-.0016); return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x); }
void main(){
  vec2 uv=(gl_FragCoord.xy*2.-R)/R.y; uv=uv*(candle>.5?1.62:1.36)+vec2(0.,-.12);
  vec3 ro=vec3(uv*.72,6.),rd=normalize(vec3(uv*.052,-1.)); float t=3.8; vec2 m=vec2(0); bool hit=false;
  for(int i=0;i<140;i++){ m=map(ro+rd*t); if(m.x<.001){hit=true;break;} t+=m.x*.6; if(t>9.)break; }
  float L=candle>.5?.05:.93-.22*smoothstep(.2,1.9,length(uv-vec2(-.3,.3)));
  float dir=uv.y;
  if(hit){
    vec3 p=ro+rd*t,n=nor(p),q=toHead(p),w=vec3(abs(q.x)/wide,q.yz);
    vec3 l1=candle>.5?normalize(vec3(-.25,-.85,1.1)):normalize(vec3(-.75,.75,.9)), l2=normalize(vec3(.9,.1,.35));
    float sh=1.; { float k=.04; for(int i=0;i<30;i++){ float h=map(p+n*.01+l1*k).x; sh=min(sh,4.5*h/k); k+=clamp(h,.02,.15); if(h<.001||k>2.4)break; } sh=clamp(sh,0.,1.); }
    float ao=0.; for(int i=1;i<6;i++){ float h=float(i)*.05; ao+=(h-map(p+n*h).x)/float(i); } ao=clamp(1.-ao*2.1,0.,1.); { vec2 u=vec2(abs(q.x)/wide,q.y+.4); float lift=1.-smoothstep(.12,.3,length(u*vec2(.7,1.4))); ao=mix(ao,1.,lift*.7*step(.4,q.z)); sh=mix(sh,1.,lift*.6*step(.4,q.z)); }
    float dif=max(dot(n,l1),0.)*mix(.5,1.,sh), rim=pow(1.-max(dot(n,-rd),0.),3.);
    float alb=mix(.98,.5,dark);
    if(m.y<1.5){
      float brow=length(vec2(max(abs(w.x-.3)-.15,0.),(w.y-(.3+EY()-.1)+ (w.x-.3)*(w.x-.3)*1.2-.0)*1.))-.012-.014*(1.-smoothstep(.1,.45,w.x)); if(q.z>.2) alb*=mix(.36,1.,smoothstep(0.,.035,brow+(n3(q*60.)-.5)*.02));
      vec2 lp=vec2(w.x,w.y+.51-smile*w.x*w.x*1.1); if(q.z>.5) alb*=mix(.66,1.,smoothstep(.0,.03,length(lp*vec2(.36,1.))-.062));
      float lash=shut>.8?abs(w.y-(EY()-.052+(w.x-.29)*(w.x-.29)*2.2)):abs(length((w-vec3(.29,EY(),.61)).xy*vec2(.42,1.)+vec2(0,mix(-.006,.05,shut)))-mix(.04,.006,shut)); if(q.z>.5&&w.x<.44&&w.x>.14&&(w.y>EY()||shut>.5)) alb*=mix(.25,1.,smoothstep(.0,.014,lash));
      if(young<.2&&candle>.5) alb*=1.-.16*smoothstep(.35,.7,n3(q*vec3(6.,34.,6.)))*smoothstep(.35,.6,w.x+max(0.,w.y-.2));
    }
    if(m.y>1.5&&m.y<2.5){ vec2 e=w.xy-vec2(.29,EY()+.004-.02*shut); float r=length(e); alb=r<.03?.03:r<.064?.3:.95; if(length(e-vec2(-.02,.022))<.013) alb=3.; }
    if(m.y>2.5&&m.y<3.5) alb=.32+.1*step(.5,fract(p.y*2.2+seed)*0.);
    if(m.y>3.5) { float st=n3(q*vec3(38.,4.,38.)); alb=(hair>2.5&&hair<3.5?.42:mix(.3,.1,dark))*(.55+st*.95); }
    float amb=candle>.5?.035:.27; L=alb*(dif*(candle>.5?1.25:.92)+amb*(.6+.4*n.y)+max(dot(n,l2),0.)*(candle>.5?.05:.13))*mix(.35,1.,ao)+rim*(candle>.5?.05:.07);
    float calm=1.; if(m.y<1.5&&q.z>.5){ // the lip and the skin above it stay light, or the shade there reads as a moustache; one dark line parts the lips
      float ly=w.y+.506-smile*w.x*w.x*1.1; calm=smoothstep(.1,.2,length(vec2(max(w.x-.12,0.),ly-.06))); float up=(1.-smoothstep(0.,.035,abs(ly-.062)-.05))*(1.-smoothstep(.14,.27,w.x)); L=mix(L,max(L,(candle>.5?.3:.6)*mix(1.,.66,dark)),up*.85);
      L*=mix(.22,1.,smoothstep(.004,.02,length(vec2(max(w.x-.17,0.),ly)))); }
    dir=p.y*.95+(n.y*.075+n.z*.05)*calm-p.x*.1+(m.y>3.5?n3(q*vec3(18.,2.,18.))*.05:0.);        // the cuts bend round the form
  }
  L=pow(clamp(L,0.,1.),.78);
  // Engraving: line thickness carries the tone; the darks get a second set of cuts across the first.
  float F=96.,aa=fwidth(dir*F)*.9; float a=abs(fract(dir*F)-.5)*2.; float ink=1.-smoothstep(-aa,aa,a-(1.-L)*1.12);
  float d2=(uv.x*.8+dir*.65); float bb=fwidth(d2*F*.8)*.9, b=abs(fract(d2*F*.8)-.5)*2.; float ink2=1.-smoothstep(-bb,bb,b-(.52-L)*1.6);
  float k=clamp(max(ink,ink2),0.,1.); k=mix(k,1.-L,.3);
  vec3 paper=candle>.5?vec3(1.,.72,.42):vec3(.95,.905,.82), inkc=candle>.5?vec3(.045,.022,.014):vec3(.13,.085,.06);
  o=vec4(mix(paper,inkc,k),1.);
}`;

// [seed, wide, jaw, nose, lips, hair, dark, shut, smile, young, turn, tilt]
const LOST = [
  [1, .94, .88, .3, .7, 1, .12, 0, .75, .75, .3, .02], [2, 1.02, 1.06, .7, .5, 0, .2, 0, .45, .35, -.28, .0], [3, .98, .94, 1.1, 1.3, 2, .72, 0, .8, .7, .22, .02], [4, 1, 1.1, .8, .5, 3, .3, 0, .35, .4, -.2, .03],
  [5, .95, .86, .5, .9, 4, .5, 0, .7, .85, -.32, .0], [6, 1.03, 1.02, 1.2, 1.2, 0, .8, 0, .55, .4, .26, .0], [7, .97, .9, .2, .4, 1, .3, 0, .6, .5, -.18, .02], [8, 1.05, 1.02, .4, .5, 2, .15, 0, .85, .9, .16, .0],
];
const GOODBYE = [
  [11, .97, .92, .5, .7, 1, .3, 1, -.35, .1, .42, .2], [12, 1.03, 1.12, 1, .5, 0, .25, 1, -.3, 0, -.45, .24], [13, 1, .98, 1.2, 1.3, 2, .7, .6, -.3, .1, .35, .14], [14, 1, 1.05, .8, .6, 3, .35, 1, -.4, .1, -.38, .22],
  [15, .96, .9, .6, .9, 4, .55, .55, -.3, .3, -.3, .12], [16, 1.04, 1.08, 1.2, 1.1, 0, .8, 1, -.3, 0, .5, .2], [17, .95, .9, .3, .5, 1, .15, .6, -.35, .5, -.5, .1], [18, 1.02, 1, .4, .5, 4, .2, 1, -.35, 0, .3, .26],
];

const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu'] });
const page = await browser.newPage();
await page.setContent('<canvas width="480" height="600"></canvas>');
const draw = (list, candle) => page.evaluate(([src, sets, lit]) => {
  const c = document.querySelector('canvas'), g = c.getContext('webgl2', { preserveDrawingBuffer: true }), p = g.createProgram();
  for (const [type, code] of [[g.VERTEX_SHADER, '#version 300 es\nin vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }'], [g.FRAGMENT_SHADER, src]]) { const s = g.createShader(type); g.shaderSource(s, code); g.compileShader(s); if (!g.getShaderParameter(s, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(s)); g.attachShader(p, s); }
  g.linkProgram(p); g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  const at = n => g.getUniformLocation(p, n); g.uniform2f(at('R'), c.width, c.height); g.uniform1f(at('candle'), lit);
  return sets.map(v => { ['seed', 'wide', 'jaw', 'nose', 'lips', 'hair', 'dark', 'shut', 'smile', 'young'].forEach((n, i) => g.uniform1f(at(n), v[i])); g.uniform2f(at('turn'), v[10], v[11]); g.drawArrays(g.TRIANGLES, 0, 3); g.finish(); return c.toDataURL('image/webp', 0.86).split(',')[1]; });
}, [FRAG, list, candle]);
for (const [name, list, candle] of [['l', LOST, 0], ['g', GOODBYE, 1]]) {
  const out = await draw(list, candle);
  await Promise.all(out.map((data, i) => writeFile(new URL(`../../public/memorial/${name}${i + 1}.webp`, import.meta.url), Buffer.from(data, 'base64'))));
}
if (process.argv[2]) { // a sheet of all of them, to look at
  await page.setViewportSize({ width: 1600, height: 1000 });
  await page.setContent(`<body style="margin:0;background:#2a1409;display:grid;grid-template-columns:repeat(8,1fr);gap:4px;align-content:start">${(await Promise.all([[LOST, 0], [GOODBYE, 1]].map(async ([l, k]) => { await page.setContent('<canvas width="480" height="600"></canvas>'); return draw(l, k); }))).flat().map(d => `<img style="width:100%" src="data:image/webp;base64,${d}">`).join('')}`);
  await page.waitForTimeout(500); await page.screenshot({ path: process.argv[2], type: 'jpeg', quality: 85, clip: { x: 0, y: 0, width: 1600, height: 510 } });
}
await browser.close();
