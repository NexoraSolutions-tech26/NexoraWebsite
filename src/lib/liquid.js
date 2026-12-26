import { clamp, lerp } from './motion';

/*
 * The Nexora mark as liquid glass.
 *
 * The mark is five capsules (three strokes and an arrow head) blended into one
 * surface, plus free drops and one copper bead. Every capsule can collapse into
 * a drop, so the same geometry plays the intro, the hero and the scroll-out.
 * The glass really refracts the page: the hero text is drawn into a texture
 * and sampled through the surface.
 */

const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

const FRAG = `
precision highp float;
uniform vec2 uRes; uniform vec2 uCenter; uniform float uScale; uniform float uPixel; uniform float uTime;
uniform vec4 uA[5]; uniform vec4 uB[5]; uniform vec4 uDrop[3]; uniform vec4 uBead;
uniform vec2 uRot; uniform vec4 uHole; uniform vec2 uInkOn; uniform sampler2D uInk;

const vec3 AQUA=vec3(.525,.800,.839);
const vec3 MIST=vec3(.902,.949,.961);
const vec3 MIDNIGHT=vec3(.024,.129,.153);
const vec3 DEEP=vec3(.059,.333,.376);
const vec3 COPPER=vec3(.80,.50,.33);

float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float cap(vec3 p,vec4 a,vec3 b){vec3 pa=p-a.xyz,ba=b-a.xyz;float h=clamp(dot(pa,ba)/(dot(ba,ba)+1e-5),0.,1.);return length(pa-ba*h)-a.w;}
vec3 turn(vec3 p){
  float c=cos(uRot.x),s=sin(uRot.x);p.xz=mat2(c,-s,s,c)*p.xz;
  c=cos(uRot.y);s=sin(uRot.y);p.yz=mat2(c,-s,s,c)*p.yz;return p;}
float glass(vec3 p){
  p=turn(p);
  float d=cap(p,uA[0],uB[0].xyz);
  d=smin(d,cap(p,uA[1],uB[1].xyz),.16);
  d=smin(d,cap(p,uA[2],uB[2].xyz),.16);
  d=smin(d,cap(p,uA[3],uB[3].xyz),.07);
  d=smin(d,cap(p,uA[4],uB[4].xyz),.07);
  for(int i=0;i<3;i++)d=smin(d,length(p-uDrop[i].xyz)-uDrop[i].w,.24);
  return d+.012*sin(p.x*5.+uTime*1.2)*sin(p.y*4.6-uTime*.9);
}
float bead(vec3 p){return length(turn(p)-uBead.xyz)-uBead.w;}
float map(vec3 p){return min(glass(p),bead(p));}
vec3 normal(vec3 p){vec2 e=vec2(.004,-.004);
  return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}

/* 1 where the ivory page shows, 0 where the dark intro still covers it */
float lightAt(vec2 px){
  if(uHole.w>.5)return 1.;
  vec2 v=px-uHole.xy;float a=atan(v.y,v.x);
  float r=uHole.z*(1.+.07*sin(3.*a+uTime*2.)+.04*sin(5.*a-uTime*2.6));
  return smoothstep(-1.,1.,r-length(v));}
vec3 page(vec2 q){
  vec2 px=uCenter+vec2(q.x,-q.y)*uScale;
  vec2 ink=texture2D(uInk,px/uRes).rg*uInkOn;
  float l=lightAt(px);
  vec3 dark=mix(MIDNIGHT,DEEP,.28*smoothstep(1.6,0.,length(q)));
  return mix(mix(dark,MIST,ink.g),mix(MIST,MIDNIGHT,ink.r),l);}
vec3 studio(vec3 r,float l){
  float box=smoothstep(.42,.52,r.y)*smoothstep(.86,.76,r.y)*smoothstep(-.7,-.6,r.x)*smoothstep(.62,.5,r.x);
  float strip=smoothstep(.72,.80,-r.x)*smoothstep(-.7,.1,r.y);
  vec3 base=mix(MIDNIGHT*1.4,mix(vec3(.80,.86,.85),vec3(1.),r.y*.5+.5),l);
  return base+vec3(1.)*box*.9+mix(AQUA,vec3(1.),l)*strip*.8;}

void main(){
  vec2 px=vec2(gl_FragCoord.x,uRes.y/uPixel-gl_FragCoord.y)*uPixel;
  vec2 q=(px-uCenter)/uScale;q.y=-q.y;
  float eps=uPixel/uScale;
  float l=lightAt(px);
  vec4 col=vec4(0.);

  /* shadow and the aqua light that passes through the glass */
  float sd=map(vec3(q+vec2(-.20,.34),0.));
  float sh=smoothstep(.34,-.16,sd);
  float ca=smoothstep(-.02,-.17,sd);
  vec3 shc=mix(DEEP,AQUA,ca*.95);
  float sa=sh*mix(.30,.55,ca)*l;
  col=vec4(shc*sa,sa);

  float flat2=map(vec3(q,0.));
  if(flat2<.42){
    vec3 rd=vec3(0.,0.,-1.);
    vec3 ro=vec3(q,.75);
    float t=0.,best=1e3,bt=0.;
    for(int i=0;i<44;i++){
      float d=map(ro+rd*t);
      if(d<best){best=d;bt=t;}
      if(d<.0015||t>1.7)break;
      t+=d*.92;
    }
    float cover=1.-smoothstep(0.,1.5*eps,best-.0015);
    if(cover>0.){
      vec3 p=ro+rd*bt;vec3 n=normal(p);
      float nv=clamp(n.z,0.,1.);
      vec3 r=reflect(rd,n);
      vec3 key=normalize(vec3(-.5,.75,.55));
      float spec=pow(max(dot(r,key),0.),140.)*1.6;
      float fres=.03+.75*pow(1.-nv,4.);
      vec3 c;
      if(bead(p)<glass(p)){
        c=COPPER*(.32+.75*max(dot(n,key),0.))+COPPER*studio(r,l)*.45+vec3(1.,.9,.8)*spec*.8;
      }else{
        vec3 rf=refract(rd,n,.75);
        float th=.03;
        for(int i=0;i<9;i++){float d=glass(p+rf*th);if(d>-.004&&i>1)break;th+=max(-d,.02);}
        vec2 ex=(p+rf*th).xy;
        vec2 bend=rf.xy*.55;
        c=vec3(page(ex+bend*.94).r,page(ex+bend).g,page(ex+bend*1.06).b);
        vec3 ab=exp(-th*mix(vec3(.9,.22,.18),vec3(1.75,.34,.26),l));
        c*=ab;
        c+=AQUA*(1.-l)*(.05+th*.5+1.05*pow(1.-nv,2.)+.12*smoothstep(.1,.9,dot(n,key)));
        /* glass on paper: dark where rays leave the page, bright where they gather */
        float side=dot(n.xy,normalize(vec2(-.55,.83)));
        c=mix(c,DEEP*.8,l*(.78*pow(1.-nv,1.7)+.16*smoothstep(-.1,.75,side)*(1.-nv)));
        c+=vec3(.95,1.,.98)*l*.34*smoothstep(-.35,-.62,side)*smoothstep(-.93,-.72,side);
        c=mix(c,studio(r,l),fres)+vec3(1.)*spec;
        c+=vec3(1.)*mix(.16,.30,l)*smoothstep(.42,.52,r.y)*smoothstep(.9,.8,r.y)*smoothstep(.55,.4,abs(r.x));
      }
      col=mix(col,vec4(c,1.),cover);
    }
  }
  gl_FragColor=col;
}`;

/* The mark, traced from the Nexora logo: left stroke, diagonal, arrow. */
const A = [-1.06, -0.8, 0.1];
const B = [-0.42, 0.5, 0.1];
const C = [0.04, -0.8, -0.08];
const D = [0.98, 0.78, 0.06];
const STROKES = [
  { a: A, b: B, r: 0.14 },
  { a: B, b: C, r: 0.14 },
  { a: C, b: D, r: 0.145 },
  { a: D, b: [0.42, 0.67, 0.06], r: 0.112 },
  { a: D, b: [1.1, 0.2, 0.06], r: 0.112 },
];
/* where each stroke waits, as a drop, before the mark forms */
const SCATTER = [
  [-2.6, 0.9, 0.2, 0.2], [2.1, 1.25, -0.1, 0.24], [-1.5, -1.5, 0, 0.17],
  [2.9, -0.7, 0.1, 0.14], [0.7, 1.7, 0, 0.11],
];

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
  return shader;
}

export function createLiquid(canvas) {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;

  const program = gl.createProgram();
  try {
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  } catch {
    return null;
  }
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const u = {};
  ['uRes', 'uCenter', 'uScale', 'uPixel', 'uTime', 'uA', 'uB', 'uDrop', 'uBead', 'uRot', 'uHole', 'uInkOn']
    .forEach((name) => { u[name] = gl.getUniformLocation(program, name); });

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]
    .forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));

  const ink = document.createElement('canvas');
  const a = new Float32Array(20);
  const b = new Float32Array(20);
  const drops = new Float32Array(12);
  let width = 1;
  let height = 1;
  let quality = 1;

  const applySize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5) * quality;
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  return {
    setQuality(q) { quality = q; applySize(); },
    resize(w, h) { width = w; height = h; applySize(); },

    /* Copy the live headline (and intro wordmark) into the refraction texture. */
    drawInk(root) {
      const k = Math.min(window.devicePixelRatio || 1, 1.5);
      ink.width = Math.round(width * k);
      ink.height = Math.round(height * k);
      const ctx = ink.getContext('2d');
      ctx.scale(k, k);
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';
      root.querySelectorAll('[data-ink]').forEach((el) => {
        let x = 0;
        let y = 0;
        for (let n = el; n && n !== root; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
        const css = getComputedStyle(el);
        ctx.font = `${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
        ctx.direction = css.direction;
        ctx.textAlign = 'left';
        if ('letterSpacing' in ctx) ctx.letterSpacing = css.letterSpacing === 'normal' ? '0px' : css.letterSpacing;
        ctx.fillStyle = el.dataset.ink === 'intro' ? '#0f0' : '#f00';
        const m = ctx.measureText(el.textContent);
        const box = m.fontBoundingBoxAscent + m.fontBoundingBoxDescent;
        ctx.fillText(el.textContent, x, y + (el.offsetHeight - box) / 2 + m.fontBoundingBoxAscent);
      });
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, ink);
    },

    /*
     * s: { time, center, scale, form (0..1), spill (0..1), rot, pointer, hole, ink }
     */
    render(s) {
      const t = s.time;
      STROKES.forEach((stroke, i) => {
        const from = SCATTER[i];
        const f = clamp((s.form - i * 0.07) / (1 - 4 * 0.07));
        const e = f * f * (3 - 2 * f);
        const swirl = (1 - e) * 2.2;
        const sx = from[0] * Math.cos(swirl * 0.5 * e) + 0.18 * Math.sin(t * 0.9 + i * 2);
        const sy = from[1] + 0.2 * Math.cos(t * 0.8 + i * 1.7) + Math.sin(e * Math.PI) * 0.35 * (i % 2 ? -1 : 1);
        /* scrolling away: strokes tear off one by one and fall */
        const drop = clamp(s.spill * 1.5 - i * 0.12);
        const fall = drop * drop * -2.6;
        const shrink = 1 - drop * 0.75;
        const breathe = 0.025 * Math.sin(t * 0.7 + i * 1.3);
        const mid = [0, 1, 2].map((k) => (stroke.a[k] + stroke.b[k]) / 2);
        for (let k = 0; k < 3; k += 1) {
          const home = k === 0 ? sx : k === 1 ? sy : from[2];
          a[i * 4 + k] = lerp(home, lerp(mid[k], stroke.a[k], shrink), e);
          b[i * 4 + k] = lerp(home, lerp(mid[k], stroke.b[k], shrink), e);
        }
        a[i * 4 + 1] += fall + breathe;
        b[i * 4 + 1] += fall + breathe;
        a[i * 4 + 3] = lerp(from[3], stroke.r, e) * (1 - drop * 0.25);
      });

      /* drop 0 follows the pointer; 1 and 2 orbit the mark */
      const calm = clamp(s.form * 1.4 - 0.4);
      drops.set([s.pointer[0], s.pointer[1], 0.05, 0.13 * calm * s.pointer[2]], 0);
      drops.set([1.32 * Math.cos(t * 0.32), 0.95 * Math.sin(t * 0.32) - s.spill * 2, 0.32 * Math.sin(t * 0.32), 0.085], 4);
      drops.set([-1.15 * Math.cos(t * 0.23 + 1), 1.05 * Math.sin(t * 0.23 + 1) - s.spill * 2.4, -0.2, 0.055], 8);

      gl.uniform2f(u.uRes, width, height);
      gl.uniform2f(u.uCenter, s.center[0], s.center[1]);
      gl.uniform1f(u.uScale, s.scale);
      gl.uniform1f(u.uPixel, width / canvas.width);
      gl.uniform1f(u.uTime, t);
      gl.uniform4fv(u.uA, a);
      gl.uniform4fv(u.uB, b);
      gl.uniform4fv(u.uDrop, drops);
      gl.uniform4f(u.uBead, 0.06 + 0.02 * Math.sin(t), lerp(2.6, 0.74, calm) + 0.05 * Math.sin(t * 1.1) - s.spill * 1.8, 0, 0.115);
      gl.uniform2f(u.uRot, s.rot[0], s.rot[1]);
      gl.uniform4f(u.uHole, s.hole[0], s.hole[1], s.hole[2], s.hole[3]);
      gl.uniform2f(u.uInkOn, s.ink[0], s.ink[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}

/* Same outline as lightAt() in the shader, as a CSS clip path with a hole. */
export function holePath(w, h, x, y, r, t) {
  let d = `M0 0H${w}V${h}H0Z`;
  for (let i = 0; i <= 72; i += 1) {
    const g = (i / 72) * Math.PI * 2;
    const k = r * (1 + 0.07 * Math.sin(3 * g + t * 2) + 0.04 * Math.sin(5 * g - t * 2.6));
    d += `${i ? 'L' : 'M'}${(x + Math.cos(g) * k).toFixed(1)} ${(y + Math.sin(g) * k).toFixed(1)}`;
  }
  return `path(evenodd, "${d}Z")`;
}
