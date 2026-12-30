/**
 * dsh-awa-bloub-alive — built Web Client bundle.
 *
 * Includes the official @meowsora/bloub-core WebGL player and animation
 * engine. Source lives in src/client.js; rebuild with `npm run build:client`.
 * Official Bloub material: Copyright (c) 2026 Jérémy Perret and MeowSora, MIT.
 * Original DSH plugin contributions: Copyright (c) 2026 dsh-awa-bloub-pet contributors, MIT.
 * See THIRD_PARTY_NOTICES.md and licenses/ for the complete notices.
 */
window.__ModuleLoader__.load({
  id: 'dsh-awa-bloub-alive',
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
var _o=Object.defineProperty;var _i=Object.getOwnPropertyDescriptor;var Ii=Object.getOwnPropertyNames;var wi=Object.prototype.hasOwnProperty;var W=(t,e,o)=>()=>{if(o)throw o[0];try{return t&&(e=t(t=0)),e}catch(n){throw o=[n],n}};var Te=(t,e)=>{for(var o in e)_o(t,o,{get:e[o],enumerable:!0})},Si=(t,e,o,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Ii(e))!wi.call(t,r)&&r!==o&&_o(t,r,{get:()=>e[r],enumerable:!(n=_i(e,r))||n.enumerable});return t};var Ri=t=>Si(_o({},"__esModule",{value:!0}),t);var Ce,xe,qt,J,q,it,Rt,j=W(()=>{Ce=[.74,.68],xe=2,qt=.3,J=Math.PI*2,q=512,it=80,Rt=1.5});function Z(t,e=0,o=1){return Math.min(Math.max(t,e),o)}function O(t,e,o){return t+(e-t)*o}function ve(t,e,o){return 1/(1+(t/e)**o)}function Vn(t,e=1){return(t%e+e)%e}function Xt(t,e,o){return Z((t-e)/(o-e))}function U(t,e,o){let n=Xt(t,e,o),r=Math.min(n,1-n),s=r**3*(10+r*(6*r-15));return n<=.5?s:1-s}function vt(t,e,o,n,r){return U(t,e,o)*(1-U(t,n,r))}function nt(t){return t*Math.PI/180}var V=W(()=>{});function hs(t,e,o,n){let r=t.createShader(o);if(!r)throw new Error("Unable to allocate a shader");try{if(t.shaderSource(r,n),t.compileShader(r),!t.getShaderParameter(r,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(r)??"Shader compilation failed");t.attachShader(e,r)}finally{t.deleteShader(r)}}function rl(t,e,o){let n=t.createProgram();if(!n)throw new Error("Unable to allocate a shader program");try{if(hs(t,n,t.VERTEX_SHADER,e),hs(t,n,t.FRAGMENT_SHADER,o),t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(n)??"Shader linking failed")}catch(r){throw t.deleteProgram(n),r}return n}function ut(t,e,o){let n=rl(t,e,o),r=new Map;function s(u){let i=r.get(u);return i===void 0&&(i=t.getUniformLocation(n,u),r.set(u,i)),i}function c(u,...i){let l=s(u),[f=0,d=0,p=0,h=0]=i;switch(i.length){case 1:t.uniform1f(l,f);break;case 2:t.uniform2f(l,f,d);break;case 3:t.uniform3f(l,f,d,p);break;default:t.uniform4f(l,f,d,p,h)}}function a(u,i,l){let f=s(`${u}[0]`);l===2?t.uniform2fv(f,i):t.uniform4fv(f,i)}return{use:()=>t.useProgram(n),set:c,setInt:(u,i)=>t.uniform1i(s(u),i),setArray:a,dispose:()=>t.deleteProgram(n)}}var Pt=W(()=>{});var ft,Dt=W(()=>{ft=`#version 300 es

uniform vec4 model, view;
uniform vec4 bounds;
out vec2 p;

vec4 project(vec2 p) {
  vec2 world = mat2(model.xy, model.zw) * p + view.xy;

  return vec4(world * view.zw, 0.0, 1.0);
}

void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0 - 1.0;
  p = bounds.xy + corner * bounds.zw;
  gl_Position = project(p);
}
`});var rn,Qe,dt,Je,Mt,ie,to,Ft,ce,eo,kt=W(()=>{rn=[2,4,4],Qe=rn.reduce((t,e)=>t+e,0),dt=52,Je=1.34,Mt=1.6,ie=.23,to=1.36,Ft=255,ce=128,eo=Ft-ce});function cn({stiffness:t,damping:e},o){let n=e/2,r=Math.sqrt(t-n*n),s=Math.exp(-n*o),c=s*Math.cos(r*o),a=s*Math.sin(r*o)/r;return{xx:c+n*a,xv:a,vx:-t*a,vv:c-n*a}}function sn(t){return Z(Math.round(t*eo)+ce,0,Ft)}function wl({state:t,field:e},o,n,r,s,c,a){let u=cn(il,o),i=cn(cl,o),l=s*s+c*c,f=Math.sqrt(l),d=Math.min(1,f/(bs+o*hl)),p=Tl*d/Math.sqrt(bs**2+l),h=ml*o/(1+El*f);for(let m=0;m<an;m++){let g=(m%dt+.5)*xs-Mt-n,A=(Math.floor(m/dt)+.5)*xs-Mt-r,E=m*vs,T=t[E+3],C=t[E+4],N=t[E+5];if(l>0){let x=Z(-(g*s+A*c)/l),v=g+x*s,G=A+x*c,H=v*v+G*G;if(H<gl){let R=Math.exp(-H*Al)*h;T+=(s*p+v*d*Ts)*R,C+=(c*p+G*d*Ts)*R,N+=Cl*R*d}}let I=a>0?a*Math.exp(-(g*g+A*A)*bl):0,L=Cs*g*I,y=Cs*A*I,S=t[E]-L,w=t[E+1]-y,P=t[E+2]-I,F=Z(L+S*u.xx+T*u.xv,-oo,oo),k=Z(y+w*u.xx+C*u.xv,-oo,oo),K=I+P*i.xx+N*i.xv;t[E]=F,t[E+1]=k,t[E+2]=K,t[E+3]=Z(S*u.vx+T*u.vv,-no,no),t[E+4]=Z(w*u.vx+C*u.vv,-no,no),t[E+5]=P*i.vx+N*i.vv;let X=m*4;e[X]=sn(F/ie),e[X+1]=sn(k/ie),e[X+2]=sn(K/to),e[X+3]=Math.round(Ft*Z(Math.sqrt(F*F+k*k)*xl))}}function Sl(){let t,e=null,o,n=-1/0,r=-1/0,s=0,c=0,a=0,u=0,i=Gt;function l(d,p){let h=d.x+d.roll*vl,m=d.y,g=i.drift[0]+(s-h),A=i.drift[1]+(c-m);if(s=h,c=m,!p||!(g||A||a||u))return Gt.drift;let E=cn(As,p),T=Z(g*E.xx+a*E.xv,-ro,ro),C=Z(A*E.xx+u*E.xv,-ro,ro);return a=g*E.vx+a*E.vv,u=A*E.vx+u*E.vv,Math.abs(T)+Math.abs(C)+(Math.abs(a)+Math.abs(u))/As.damping<yl?(a=0,u=0,Gt.drift):[T,C]}function f(d,p){if(d.still)return e=null,i;if(d.clock===o)return i;let h=o===void 0?_l:Math.min(d.clock-o,Il),m=l(p,o===void 0?0:h);o=d.clock;let g=d.contact,A=g?.x??0,E=g?.y??0,T=g&&e?A-e.x:0,C=g&&e?E-e.y:0,N=T*T+C*C,I=N>ll&&N<ul;g?.pressed&&(r=o),e=g;let L=g?Math.max(0,1-(o-r)*pl):0;return o-n>=fl&&(t=void 0),(L||I)&&(n=o,t??={state:new Float32Array(an*vs),field:new Uint8Array(an*4)}),t&&wl(t,I?Math.min(h,dl):h,A,E,I?T:0,I?C:0,L),i=t||m!==Gt.drift?{field:t?.field??null,drift:m}:Gt,i}return f}function ys(){let t=new WeakMap;return(e,o)=>{let{owner:n,settings:r}=e;if(r.type!=="plush")throw new Error("Expected plush settings");if(!r.brush)return t.delete(n),Gt;let s=t.get(n);return s||(s=Sl(),t.set(n,s)),s(e,o)}}var il,cl,As,oo,no,ll,ul,fl,dl,pl,bs,hl,ml,El,gl,Al,bl,Tl,Cl,Ts,xl,Cs,vl,ro,yl,_l,Il,vs,xs,an,Gt,_s=W(()=>{V();kt();il={stiffness:156,damping:17.5},cl={stiffness:545,damping:26},As={stiffness:205,damping:14},oo=.21,no=2.9,ll=1e-7,ul=1.15,fl=1.2,dl=.055,pl=7,bs=.001,hl=4.4,ml=49,El=1.88,gl=.27,Al=23,bl=10.8,Tl=1.25,Cl=.9,Ts=6.4,xl=5.6,Cs=.63,vl=.8,ro=.38,yl=1e-4,_l=1/60,Il=2,vs=6,xs=2*Mt/dt,an=dt*dt,Gt={field:null,drift:[0,0]}});function Dl(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function so(t,e){let o=Rl[e],n=e==="guard",r=Dl(o.seed),s=new Float32Array(t*Qe),{sin:c,cos:a,sqrt:u}=Math,i=0;for(let l=0;l<t;l++){let f=n?(l+.5)*Pl%1:(l+r())/t,d=f*(n?.235+.765*f:.46+.54*f),p=u(d),h=u(1-d),m=1-r(),g=m*J,A=a(g)*h,E=c(g)*h,T=A+.063*c(3*A-4*E)+.019*a(15*E+6*A),C=-E+.054*a(5*A+E)+.018*c(11*A-12*E),N=.52*c(9*T-6*C)+.33*a(14*C+5*T)+.18*c(22*T+17*C),I=.62*a(32*T-15*C+3*N)+.38*c(51*C+23*T+2*N),L=c(83*T+17*C+4*I)*a(61*C-39*T)+.43*a(133*T+94*C),y=.74*I+.26*L,S=Ss.flow*N+Ss.tuft*y,w=Rs.flow*N+Rs.tuft*y,P=A*(.46+.54*h)+(.24+.48*N)*p,F=E*h*h+(1.22+.18*a(3*A))*p,k=n&&r()<Is.chance,K=k?Is:o,X=k?ws.stray:ws.regular,x=Math.atan2(F,P)-S-(r()-.5)*X,v=ln.tuft*y+ln.flow*N+(r()-.5)*ln.variation,H=(.068+.088*r()+.047*r())*(.766+.294*h*h)*(1+w)*K.length,R=(.00119+.00248*r())*K.width,M=le.flow*N+le.locks*I+le.wisps*L+le.loft*w+le.variation*(r()-.5),Y=r(),tt=r();s[i++]=A,s[i++]=E,s[i++]=H*a(x),s[i++]=H*c(x),s[i++]=v,s[i++]=Y,s[i++]=Nl+Ll*M+Ol*tt**7,s[i++]=R,s[i++]=tt,s[i++]=m}return s}var Rl,Is,Nl,Ll,Ol,ws,Ss,Rs,ln,le,Pl,Ns=W(()=>{j();kt();Rl={underfur:{seed:562,length:.455,width:1.38},pile:{seed:8955,length:.93,width:1},guard:{seed:17348,length:1.11,width:.76}},Is={chance:.035,length:1.34,width:.47},Nl=.427,Ll=.49,Ol=.096,ws={regular:.55,stray:1.28},Ss={flow:.245,tuft:.14},Rs={flow:.05,tuft:.11},ln={tuft:.058,flow:.049,variation:.16},le={flow:.05,locks:.055,wisps:.024,loft:.38,variation:.333},Pl=(Math.sqrt(5)-1)/2});function ao(t){let e=[];function o(){t.useProgram(null);for(let i of e.splice(0))i()}function n(i,l){if(!i)throw new Error("WebGL could not allocate a plush resource");return e.push(()=>l(i)),i}function r(i,l){return n(ut(t,i,l),f=>f.dispose())}function s(i,l,f,d=!1){let p=n(t.createTexture(),m=>t.deleteTexture(m));t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,p);let h=f===t.RGBA32F?t.NEAREST:t.LINEAR;return t.texStorage2D(t.TEXTURE_2D,d?1+Math.floor(Math.log2(i)):1,f,i,l),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,d?t.LINEAR_MIPMAP_LINEAR:h),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,h),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),p}function c(){return n(t.createBuffer(),i=>t.deleteBuffer(i))}function a(){return n(t.createVertexArray(),i=>t.deleteVertexArray(i))}function u(){return n(t.createFramebuffer(),i=>t.deleteFramebuffer(i))}return{program:r,texture:s,buffer:c,array:a,target:u,dispose:o}}var un=W(()=>{Pt()});var fn,st,io,Ls,Ct=W(()=>{j();kt();fn=`
const vec2 LIGHT = vec2(-.55919, -.82904);
`,st=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
const float TAU = ${J};
const float BORDER = ${Je};
${fn}
float sat(float x) { return clamp(x, 0., 1.); }
`,io=`
const float MIN_RADIUS = 1e-5;
const float FIELD_EXTENT = ${Mt};
const float COMB_RANGE = ${ie};
const float DENT_RANGE = ${to};
const float BYTE_MAX = ${Ft}.;
const float FIELD_ZERO = ${ce}.;
const float FIELD_SPAN = ${eo}.;
uniform vec2 uScreen;
uniform vec4 uScene;
uniform vec2 uTurn;
uniform float uPixel;
uniform sampler2D uProfile;
uniform sampler2D uField;
uniform bool uContact;

mat2 rotation() {
  return mat2(uTurn.x, uTurn.y, -uTurn.y, uTurn.x);
}

vec2 world(vec2 p) {
  return uScene.xy + rotation() * (p * uScene.zw);
}

vec4 deformation(vec2 p) {
  if (!uContact) return vec4(0.);
  vec4 stamp = textureLod(uField, p / (2. * FIELD_EXTENT) + .5, 0.);
  return vec4((stamp.xyz * BYTE_MAX - FIELD_ZERO) * vec3(COMB_RANGE, COMB_RANGE, DENT_RANGE) / FIELD_SPAN, stamp.w);
}

vec4 profileAt(float turn) {
  int n = textureSize(uProfile, 0).x;
  float index = fract(turn) * float(n);
  int i = int(index);
  vec4 a = texelFetch(uProfile, ivec2(i & (n - 1), 0), 0);
  vec4 b = texelFetch(uProfile, ivec2((i + 1) & (n - 1), 0), 0);
  vec4 profile = mix(a, b, fract(index));
  profile.xz = max(vec2(MIN_RADIUS), profile.xz);
  return profile;
}
`,Ls=`
const float NAP_COVERAGE = .25;
const float NAP_BIAS = -1.03;
const vec2 PIXEL_RANGE = vec2(.045, .22);
const float PILE_RADIUS = 1.055;
const float EDGE_AA = .81;
const float MIN_ALPHA = .001;
uniform sampler2D uCoat;

vec4 coatAt(vec2 disk, float pixel, float compact) {
  vec4 texel = texture(uCoat, .5 + disk / (2. * BORDER), NAP_BIAS * compact);
  float r = length(disk);
  float aa = max(pixel, length(vec2(dFdx(r), dFdy(r)))) * EDGE_AA;
  float coverage = 1. - smoothstep(-aa, aa, r - PILE_RADIUS);
  float alpha = r < BORDER ? texel.a : 0.;
  float blend = mix(compact * NAP_COVERAGE, 1., smoothstep(PIXEL_RANGE.x, PIXEL_RANGE.y, pixel));
  return vec4(texel.rgb / max(texel.a, MIN_ALPHA), mix(alpha, coverage, blend));
}
`});var Os,Ps=W(()=>{Ct();Os=st+`
const float BACKING_HEIGHT = .485;
const float EDGE_INSET = .07;
const float EDGE_OUTSET = .012;
in vec2 vPoint;
out vec4 frag;
void main() {
  float alpha = 1.-smoothstep(-EDGE_INSET, EDGE_OUTSET, length(vPoint*BORDER)-1.);
  frag = vec4(.5,.5,BACKING_HEIGHT,1.)*alpha;
}
`});var Ds,Ms=W(()=>{Ct();Ds=st+`
in vec4 vColor;
in float vEdge;
out vec4 frag;
void main() {
  float a = vColor.a * (1. - smoothstep(.48, 1.04, abs(vEdge)));
  frag = vec4(vColor.rgb * a, a);
}
`});var co,dn=W(()=>{co=`
layout(location = 0) in vec2 aRoot;
layout(location = 1) in vec4 aGuide;
layout(location = 2) in vec4 aTraits;
const float WAVE_FREQUENCY = 8.5;
const vec2 WAVE_AMPLITUDE = vec2(.024, .013);
const float TIP_FREQUENCY = 1.69;
const float BEND_LIMIT = .365;
const float TIP_TAPER = .84;
const float LOFT_GAIN = .165;
const float LOFT_WAVE = .025;
const float LOFT_FREQUENCY = 11.;
const float MIN_LENGTH = 1e-7;
uniform vec3 uGroom;
out float vEdge;
out vec4 vColor;

float section() {
  vEdge = (gl_VertexID & 1) == 0 ? -1. : 1.;
  return float(gl_VertexID >> 1) * uGroom.y;
}

float strand(float t, vec2 dir, float curvature, out vec2 path, out vec2 tangent) {
  vec2 across = vec2(dir.y, -dir.x) * curvature;
  float phase = aGuide.w * TAU;
  float phi = t * WAVE_FREQUENCY + phase;
  float arch = .5 * TAU * t;
  float tip = phi * TIP_FREQUENCY;
  float bend = aGuide.z * sin(arch) + WAVE_AMPLITUDE.x * (sin(phi) - sin(phase))
               + WAVE_AMPLITUDE.y * t * sin(tip);
  float turn = aGuide.z * .5 * TAU * cos(arch) + WAVE_AMPLITUDE.x * WAVE_FREQUENCY * cos(phi)
               + WAVE_AMPLITUDE.y * (sin(tip) + t * WAVE_FREQUENCY * TIP_FREQUENCY * cos(tip));
  float limit = 1. / (1. + abs(bend) / BEND_LIMIT);
  tangent = dir + across * turn * limit * limit;
  path = dir * t + across * bend * limit;
  return aTraits.x + LOFT_GAIN * t + LOFT_WAVE * sin(phase + t * LOFT_FREQUENCY);
}

float extrude(inout vec2 p, inout vec2 tangent, float t, float pixel) {
  tangent /= max(MIN_LENGTH, length(tangent));
  float width = aTraits.y * uGroom.x * (1. - TIP_TAPER * t * t);
  float span = max(width, pixel);
  p += vec2(-tangent.y, tangent.x) * span * vEdge;
  return width / span;
}

vec2 axis(vec2 n) {
  return vec2(n.x * n.x - n.y * n.y, 2. * n.x * n.y);
}
`});var Fs,ks=W(()=>{Ct();dn();Fs=st+co+`
const vec2 OPACITY = vec2(.92, .29);
uniform float uTexel;
void main() {
  float t = section();
  vec2 p, tangent;
  float loft = strand(t, aGuide.xy, 1., p, tangent);
  float coverage = extrude(p, tangent, t, uTexel);
  vColor = vec4(axis(tangent) * .5 + .5, sat(loft), (OPACITY.x - OPACITY.y * t * t) * coverage);
  gl_Position = vec4((aRoot + p) / BORDER, 0., 1.);
}
`});var lo,pn=W(()=>{Ct();lo=st+`
out vec2 vPoint;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  vPoint = p * 2. - 1.;
  gl_Position = vec4(vPoint, 0., 1.);
}
`});function Ws(t,e,o){let n=o.texture(ue,ue,t.RGBA8,!0),r=o.array(),s=o.buffer();function c(f,d,p,h){t.bindVertexArray(r),f.set("uGroom",h,1/p,d),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,2*(p+1),Math.ceil(d))}t.bindVertexArray(r),t.bindBuffer(t.ARRAY_BUFFER,s);let a=Float32Array.BYTES_PER_ELEMENT,u=0;for(let[f,d]of rn.entries())t.enableVertexAttribArray(f),t.vertexAttribPointer(f,d,t.FLOAT,!1,Qe*a,u),u+=d*a,t.vertexAttribDivisor(f,1);let i=ao(t);try{let f=i.program(lo,Os),d=i.program(Fs,Ds);if(e.bind(),t.bindFramebuffer(t.FRAMEBUFFER,i.target()),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw new Error("Incomplete plush framebuffer");t.viewport(0,0,ue,ue),t.clear(t.COLOR_BUFFER_BIT),f.use(),t.drawArrays(t.TRIANGLES,0,3),d.use(),d.set("uTexel",2*Je/ue),t.bufferData(t.ARRAY_BUFFER,so(Gs,"underfur"),t.STATIC_DRAW),c(d,Gs,Bs,zs),t.bufferData(t.ARRAY_BUFFER,so(Hs,"pile"),t.STATIC_DRAW),c(d,Hs,Bs,zs),t.bindFramebuffer(t.FRAMEBUFFER,null),t.generateMipmap(t.TEXTURE_2D),t.bufferData(t.ARRAY_BUFFER,so(Us,"guard"),t.STATIC_DRAW)}finally{t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),t.bindBuffer(t.ARRAY_BUFFER,null),e.bind(),i.dispose()}function l(f,d,p){if(d<=mn)return;let m=Z(d/kl)**O(Gl,1,p),g=Us*m*U(d,mn,2*mn),A=Hl*3.05/(Ul*d),E=(Fl**hn+A**hn)**(1/hn);c(f,g,Ml,E)}return{texture:n,drawGuards:l}}var ue,Gs,Hs,Us,Bs,Ml,zs,Fl,kl,Gl,Hl,hn,Ul,mn,qs=W(()=>{V();kt();Ns();un();Ps();Ms();ks();pn();ue=832,Gs=9664,Hs=20536,Us=10800,Bs=5,Ml=8,zs=1.59,Fl=1.1,kl=880,Gl=1.36,Hl=.45,hn=4,Ul=.00185,mn=18});function pe(t){return(t+q)%q}function En(t,e){let o=0;for(let n=-fe;n<=fe;n++)o+=t[pe(n)];for(let n=0;n<q;n++)e[n]=o/Bl,o+=t[pe(n+fe+1)]-t[pe(n-fe)]}function Xl(t,e,o){for(let n=0;n<q;n++){let r=e[n],s=e[pe(n-1)],c=e[pe(n+1)],a=(c-s)/(2*de),u=(c+s-2*r)/(de*de),i=r*r+a*a,l=Math.max(0,r*u-i-a*a);o[4*n]=t[n],o[4*n+1]=a,o[4*n+2]=r,o[4*n+3]=l>0?l/(l+zl*i*Math.sqrt(i)):0}}function Xs(t){let e=new Float32Array(q*4),o=new Float64Array(q),n=new Float64Array(q),r;return function(c,a){r!==c&&(En(c,o),En(o,n),En(n,o),Xl(c,o,e),t.texSubImage2D(t.TEXTURE_2D,0,0,0,q,1,t.RGBA,t.FLOAT,e),r=c);let u=Math.sin(a.roll)*a.scaleX,i=Math.cos(a.roll)*a.scaleY,l=0;for(let f=0;f<q;f++)l=Math.max(l,c[f]*(Wl[f]*u+ql[f]*i));return l}}var de,fe,Bl,zl,Wl,ql,Ys=W(()=>{j();de=J/q,fe=10,Bl=2*fe+1,zl=4,Wl=Float32Array.from({length:q},(t,e)=>Math.cos(e*de)),ql=Float32Array.from({length:q},(t,e)=>Math.sin(e*de))});var uo,gn=W(()=>{uo=`
const vec3 KEY = normalize(vec3(LIGHT, 1.12));
const float WRAP = .48;
const float MID_LIGHT = .639;
const float MID_HEIGHT = .525;
const vec2 BODY_CONTRAST = vec2(1.185, .896);
const vec2 SHEEN = vec2(.073, .039);

const vec3 LUMA = vec3(.2126, .7152, .0722);
const vec2 DARK_RANGE = vec2(-.06, .42);
const float LIGHT_GAIN = .37;
const float MIN_LIGHT_GAIN = .24;
const float HIGHLIGHT_RANGE = .46;
const float TONE_RESERVE = .06;
const float SHOULDER = .12;
const float SPREAD_START = .6;
const float CONTRAST_GAIN = .30;
const float SHADOW_START = .87;
const vec2 SHADOW_CHROMA = vec2(1.7, .8);
const float RECOVERY_BASE = .4;
const float RECOVERY_GAIN = 3.;
const float RECOVERY_LIMIT = .95;
const float CUBIC_WEIGHT = .7;
const float EPSILON = 1e-6;
uniform vec3 uColor;
uniform float uTime;
uniform vec2 uDrift;
uniform float uCompact;
const vec3 HALF_VECTOR = normalize(KEY + vec3(0., 0., 1.));
const vec3 FILL = normalize(vec3(-LIGHT, -.16));
const float GLOSS_POWER = 12.;
const float RIM_POWER = 2.4;
const float RIM_BASE = .44;
const vec2 FIBER_CONTRAST = vec2(1.78, 1.6);
const vec2 RIM_LIGHT = vec2(.44, .32);
const float COMB_SHADE = .025;
const float DENT_SHADE = .09;
const float DENT_SCATTER = .24;
const float RIM_SOFTNESS = .09;
const float CROWN_HEIGHT = 1.26;
const vec2 OCCLUSION = vec2(.209, .125);
const float DRIFT_GAIN = .095;
const vec2 WIND = vec2(.004, .003);
const vec3 WIND_RATE = vec3(2.3, 1.7, 2.1);
const vec3 WIND_PHASE = vec3(-4., -8., 9.);

float wrappedLight(vec3 normal) {
  return sat((dot(normal, KEY) + WRAP) / (1. + WRAP));
}

float rollOff(float delta, float span) {
  return delta * span * inversesqrt(max(EPSILON, span * span + delta * delta));
}

float fiberTone(float luma, float white, float light, float detail) {
  float center = max(TONE_RESERVE, luma - TONE_RESERVE * white * white * white * white);
  float gain = max(MIN_LIGHT_GAIN, LIGHT_GAIN * smoothstep(DARK_RANGE.x, DARK_RANGE.y, luma));
  float span = light > 0. ? HIGHLIGHT_RANGE * (1. - center) : center;
  float tone = center + rollOff(gain * light, span) + gain * detail;
  float mid = clamp(tone, SHOULDER, 1. - SHOULDER);
  return mid + rollOff(tone - mid, SHOULDER);
}

vec3 dyeFiber(vec3 color, float light, float detail) {
  float luma = dot(color, LUMA);
  float low = min(min(color.r, color.g), color.b);
  float high = max(max(color.r, color.g), color.b);
  float weight = smoothstep(SPREAD_START, 1., high - low);
  float contrast = 1. + CONTRAST_GAIN * weight;
  float tone = fiberTone(luma, low, light * contrast, detail * contrast);

  float shadow = max(0., luma - tone) * smoothstep(SHADOW_START, 1., high);
  float chroma = 1. + mix(SHADOW_CHROMA.x, SHADOW_CHROMA.y, weight) * shadow;
  float limit = min(tone / max(luma - low, EPSILON), (1. - tone) / max(high - luma, EPSILON));
  vec3 rgb = tone + (color - luma) * min(chroma, limit);

  float room = dot(LUMA, color * (1. - color));
  float recovery = weight * min(RECOVERY_LIMIT, RECOVERY_BASE + RECOVERY_GAIN * room);
  vec3 axis = clamp(2. * color - luma - .5 * (high + low), -1., 1.);
  vec3 bend = mix(axis, axis * axis * axis, CUBIC_WEIGHT);
  return rgb + recovery * bend * rgb * (1. - rgb);
}

vec2 shift(vec2 p) {
  vec3 phase = uTime * WIND_RATE + p.yyx * WIND_PHASE;
  float r = min(1., dot(p, p));
  vec2 wind = vec2(WIND.x * sin(phase.x) + WIND.y * sin(phase.y),
                   -WIND.x * cos(phase.z));
  return (wind + uDrift * DRIFT_GAIN) * r;
}

float optical(vec2 weights) {
  return mix(weights.x, weights.y, uCompact);
}

vec4 volume(vec2 p, vec4 profile) {
  float radius = profile.z;
  float r2 = dot(p, p);
  float q = sat(r2 / (radius * radius));
  float d = mix(1., radius * radius, q);
  vec2 slope = p + vec2(p.y, -p.x) * (q * profile.y / radius);
  float z = sqrt((1. - q) * d * d * d + RIM_SOFTNESS * r2);
  return vec4(normalize(vec3(CROWN_HEIGHT * slope, z)), profile.w * q * (2. - q));
}

vec3 lit(vec4 surface, vec2 tangent, float height, float thin, vec2 touch) {
  mat2 turn = rotation();
  vec2 slope = surface.xy * (sqrt(uScene.z * uScene.w) / uScene.zw);
  vec3 normal = normalize(vec3(turn * slope, surface.z));
  float broad = wrappedLight(normal) - MID_LIGHT;
  float rim = pow(sat(1. - normal.z), RIM_POWER);
  float back = sat(dot(normal, FILL));
  float nh = dot(HALF_VECTOR, normal);
  vec2 h = transpose(turn) * (HALF_VECTOR.xy - normal.xy * ((nh + HALF_VECTOR.z) / (1. + normal.z)));
  vec2 angle = vec2(h.x * h.x - h.y * h.y, 2. * h.x * h.y);
  float parallel2 = .5 * (dot(h, h) + dot(tangent, angle));
  float glint = pow(sat(1. - parallel2), GLOSS_POWER) * sat(nh) * sat(nh);

  float relief = (height - MID_HEIGHT) * (1. - DENT_SCATTER * touch.x);
  float shade = optical(OCCLUSION) * surface.w + DENT_SHADE * touch.x + COMB_SHADE * touch.y;
  float scatter = mix(RIM_BASE, 1., back) * (rim + thin * (1. - uCompact));
  float light = broad * optical(BODY_CONTRAST) - shade;
  light += glint * optical(SHEEN) + scatter * optical(RIM_LIGHT);
  return dyeFiber(uColor, light, relief * optical(FIBER_CONTRAST));
}
`});var Vs,Ks=W(()=>{Ct();gn();Vs=st+io+Ls+uo+`
const float PRESS_LIGHT = .115;
const float DARK_PRESS_LIMIT = .26;
const float PRESS_SHEEN = .21;
const vec2 PRESS_SLOPE = vec2(.035, .4);
const vec2 PRESS_LOFT = vec2(.4, .61);
const float DENT_STEP = .065;
const float DENT_SLOPE = 1.11;
const float DENT_PRESS = .049;
const float COMB_TILT = .23;
const float COMB_GAIN = .48;
const float MIN_LOFT_RADIUS = .0284;
const float TUFT_GAIN = .18;
const float TUFT_SLOPE = .50;
const float LIGHT_REACH = .044;
const float CAVITY_SHADE = .34;
const vec3 SHADOW_TINT = vec3(.135, .081, .065);
const vec3 CONTACT = vec3(5.4, 140., .188);
const vec3 AMBIENT = vec3(2.15, 45., .119);
uniform vec4 uShadow;
in vec2 vPoint;
out vec4 frag;

vec4 ground(vec2 screen) {
  if (uShadow.w <= 0.) return vec4(0.);
  vec2 q = (screen - uShadow.xy) / uShadow.z;
  float contact = CONTACT.z * exp(-dot(q * q, CONTACT.xy));
  float ambient = AMBIENT.z * exp(-dot(q * q, AMBIENT.xy));
  return vec4(SHADOW_TINT, 1.) * ((ambient + contact) * uShadow.w);
}

vec2 relief(vec2 disk, float height) {
  vec2 uv = .5 + disk / (2. * BORDER);
  float texels = float(textureSize(uCoat, 0).x) / (2. * BORDER);
  float lod = log2(max(uPixel, MIN_LOFT_RADIUS) * texels);
  vec2 offset = transpose(rotation()) * LIGHT * (LIGHT_REACH / (2. * BORDER));
  vec4 local = textureLod(uCoat, uv, lod);
  vec4 ahead = textureLod(uCoat, uv + offset, lod);
  float loft = local.b / max(MIN_ALPHA, local.a);
  float slope = loft * ahead.a - ahead.b;
  float cavity = max(0., loft - height);
  float raised = height + TUFT_GAIN * (height - loft) - cavity * CAVITY_SHADE + slope * TUFT_SLOPE;
  return vec2(raised, 1. - local.a);
}

void main() {
  vec2 screen = vPoint * uScreen;
  mat2 inverseTurn = transpose(rotation());
  vec2 p = inverseTurn * (screen - uScene.xy) / uScene.zw;
  vec4 stamp = deformation(screen);
  vec2 bend = inverseTurn * stamp.xy;
  vec2 material = p - shift(p) - COMB_GAIN * bend + p * stamp.z * DENT_PRESS;
  vec4 profile = profileAt(atan(material.y, material.x + 1e-8) / TAU);
  vec2 disk = material / mix(1., profile.x, sat(length(material) / profile.x));
  vec4 silk = coatAt(disk, uPixel / profile.x, uCompact);
  vec4 coat = vec4(0.);
  if (silk.a > MIN_ALPHA) {
    vec2 tuft = relief(disk, silk.b);
    vec4 surface = volume(material, profile);
    float sheen = 0.;
    if (uContact) {
      vec2 h = vec2(DENT_STEP, 0.);
      vec2 dent = vec2(deformation(screen + h).z - deformation(screen - h).z,
                       deformation(screen + h.yx).z - deformation(screen - h.yx).z) * DENT_SLOPE;
      surface.xy += inverseTurn * dent - COMB_TILT * bend;
      float facing = max(0., dot(dent, LIGHT));
      float peak = max(uColor.r, max(uColor.g, uColor.b));
      float dark = 1. - smoothstep(0., DARK_PRESS_LIMIT, peak);
      float ridge = smoothstep(PRESS_SLOPE.x, PRESS_SLOPE.y, facing);
      sheen = PRESS_SHEEN * dark * ridge * smoothstep(PRESS_LOFT.x, PRESS_LOFT.y, tuft.x);
      tuft.x += PRESS_LIGHT * facing;
    }
    vec3 rgb = lit(surface, silk.rg * 2. - 1., tuft.x, tuft.y, stamp.zw);
    coat = vec4(mix(rgb, vec3(1.), sheen) * silk.a, silk.a);
  }
  frag = coat + ground(screen) * (1. - coat.a);
}
`});var he,js,fo=W(()=>{j();he=`#version 300 es
precision highp float;

const int MAX_PATH_POINTS = ${it};
const float ANTIALIAS_HALF_WIDTH = 0.69;
const float MIN_PIXEL_WIDTH = 1e-6;
const float MIN_NORMAL_LENGTH = 1e-6;
const float MIN_EDGE_SQUARED = 1e-12;
const float MAX_DISTANCE_SQUARED = 1e8;

in vec2 p;
uniform vec2 points[MAX_PATH_POINTS];
uniform float count;
uniform vec3 tint;
out vec4 result;

float distanceToPath(vec2 position, out vec2 normal) {
  bool inside = false;
  int n = int(count);
  vec2 a = points[n - 1];
  float nearest = MAX_DISTANCE_SQUARED;
  vec2 delta = vec2(0.0);

  for (int i = 0; i < n; i++) {
    vec2 b = points[i];
    vec2 edge = b - a;
    vec2 q = position - a;
    float along = clamp(dot(q, edge) / max(dot(edge, edge), MIN_EDGE_SQUARED), 0.0, 1.0);
    vec2 offset = q - edge * along;
    float squared = dot(offset, offset);
    if (squared < nearest) {
      nearest = squared;
      delta = offset;
    }

    if ((a.y > position.y) != (b.y > position.y) && q.x < edge.x * q.y / edge.y) {
      inside = !inside;
    }
    a = b;
  }

  float dist = sqrt(nearest);
  float signedDistance = inside ? -dist : dist;
  normal = dist > MIN_NORMAL_LENGTH ? delta / dist : vec2(1.0, 0.0);
  return signedDistance;
}

float distanceToPath(out vec2 normal) {
  return distanceToPath(p, normal);
}
`,js=he+`
void main() {
  vec2 normal;
  float signedDistance = distanceToPath(normal);
  float pixel = length(vec2(dot(normal, dFdx(p)), dot(normal, dFdy(p))));
  float w = ANTIALIAS_HALF_WIDTH * max(pixel, MIN_PIXEL_WIDTH);
  result = vec4(tint, 1.) * (1.0 - smoothstep(-w, w, signedDistance));
}
`});var $s,Zs=W(()=>{fo();Ct();$s=he+fn+`
const vec3 HASH_SCALE = vec3(.1031, .1030, .0973);
const float HASH_OFFSET = 33.33;
const float TUFT_SCALE = .28;
const vec2 GRAIN_STRETCH = vec2(1., .62);
const vec2 CROSS_STRETCH = vec2(.94, .59);
const vec2 TUFT_SHIFT = vec2(1.7, 1.3);
const float CROSS_GAIN = .63;
const vec2 CONTACT_WIDTH = vec2(.025, .072);
const vec2 CONTACT_DEPTH = vec2(.10, .225);
const float MIN_CONTACT_PX = 1.5;
const float NAP_CONTACT = .12;
const vec2 BEVEL_LIGHT = vec2(.051, .044);
const float FELT_BEVEL = .042;
const float EDGE_SOFTNESS = 1.12;
const float ICON_SOFTNESS = .652;
const vec2 THIN_EYE = vec2(.008, .044);
const float GRAIN_INSET = 1.65;
const float GRAIN_SCALE = 177.;
const float GRAIN_GAIN = .075;
const vec2 FELT_SIZE = vec2(.28, .32);
const vec2 LEFT_SEED = vec2(13.71, 37.83);
const vec2 RIGHT_SEED = vec2(79.17, 11.59);
const vec2 GRAIN_FOOTPRINT = vec2(.77, 1.78);
const vec2 STITCH_WIDTH = vec2(1., 2.4);
const float STITCH_WEIGHT = .18;
uniform vec4 uFeltPose;
uniform vec4 uFeltBasis;
uniform vec4 uFeltArc;
uniform int uEyeIndex;
uniform float uCompact;

float hash(vec2 p) {
  vec3 h = fract(p.xyx * HASH_SCALE);
  h += dot(h, h.yzx + HASH_OFFSET);
  return fract((h.x + h.y) * h.z);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

vec2 feltUV() {
  vec4 arc = uFeltArc;
  vec2 q = mat2(uFeltBasis.xy, uFeltBasis.zw) * (p - uFeltPose.xy);
  if (arc.w != 0.) {
    q.y += arc.x;
    float angle = atan(q.x * arc.z, 1. - q.y * arc.z);
    float t = clamp(angle / arc.w, -1., 1.);
    vec2 tangent = vec2(cos(t * arc.w), sin(t * arc.w));
    vec2 center = vec2(1., tangent.y / (1. + tangent.x)) * (tangent.y / arc.z);
    vec2 delta = q - center;
    q = vec2(t * arc.y + dot(delta, tangent), dot(delta, vec2(-tangent.y, tangent.x)));
  }
  vec2 seed = uEyeIndex == 0 ? LEFT_SEED : RIGHT_SEED;
  return q / uFeltPose.zw * FELT_SIZE * GRAIN_SCALE + seed;
}

void main() {
  vec2 direction;
  float edge = distanceToPath(direction);
  vec2 outward = edge < 0. ? -direction : direction;
  vec2 gradient = vec2(dot(outward, dFdx(p)), dot(outward, dFdy(p)));
  float pixel = max(length(gradient), MIN_PIXEL_WIDTH);
  float aa = mix(EDGE_SOFTNESS, ICON_SOFTNESS, smoothstep(THIN_EYE.x, THIN_EYE.y, pixel)) * pixel;
  float widthPx = min(uFeltPose.z, uFeltPose.w) / pixel;
  float resolved = smoothstep(STITCH_WIDTH.x, STITCH_WIDTH.y, widthPx);
  float stitch = STITCH_WEIGHT * (1. - resolved);
  float coverage = 1. - smoothstep(-aa, aa, edge - stitch * pixel);

  float facing = dot(gradient / pixel, vec2(LIGHT.x, -LIGHT.y));
  float away = .5 - .5 * facing;
  float width = mix(CONTACT_WIDTH.x, CONTACT_WIDTH.y, away);
  float depth = mix(CONTACT_DEPTH.x, CONTACT_DEPTH.y, away) * (1. + uCompact * NAP_CONTACT);
  float spread = max(width, MIN_CONTACT_PX * pixel);
  float shadow = depth * (1. - smoothstep(0., spread, edge));

  vec2 uv = feltUV();
  float footprint = max(length(dFdx(uv)), length(dFdy(uv)));
  float detail = 1. - smoothstep(GRAIN_FOOTPRINT.x, GRAIN_FOOTPRINT.y, footprint);
  float grain = 0.;
  if (detail > 0. && edge < 0.) {
    float tuft = noise(uv * TUFT_SCALE);
    grain = noise(uv * GRAIN_STRETCH + tuft * TUFT_SHIFT.x) - .5;
    grain += CROSS_GAIN * (noise(uv.yx * CROSS_STRETCH - tuft * TUFT_SHIFT.y) - .5);
    grain *= smoothstep(0., GRAIN_INSET * aa, -edge);
  }
  float bevel = smoothstep(-FELT_BEVEL, 0., edge);
  float relief = (BEVEL_LIGHT.x * facing - BEVEL_LIGHT.y) * bevel;
  vec3 thread = tint + resolved * relief + detail * GRAIN_GAIN * grain;
  float alpha = coverage + shadow * (1. - coverage);
  result = vec4(clamp(thread, 0., 1.) * coverage, alpha);
}
`});var Qs,Js=W(()=>{Ct();Qs=st+`
const vec2 EDGE_FADE = vec2(.32, 1.04);
in vec4 vColor;
in float vEdge;
out vec4 frag;
void main(){
  float alpha = vColor.a * (1.-smoothstep(EDGE_FADE.x, EDGE_FADE.y, abs(vEdge)));
  frag = vec4(vColor.rgb * alpha, alpha);
}
`});var ta,ea=W(()=>{Ct();dn();gn();ta=st+io+uo+co+`
const vec2 NAP_GUIDE = vec2(.72, 1.28);
const vec2 CURVATURE = vec2(1.12, .74);
const float SURFACE_TURN = .84;
const float PIXEL_PAD = .9;
const vec2 FLEX = vec2(.52, .73);
const float FLUTTER = .0055;
const vec2 FLUTTER_RATE = vec2(1.24, 1.17);
const vec2 FLUTTER_PHASE = vec2(3., 4.);
const vec2 PUFF_PHASE = vec2(2.45, .73);
const float PUFF = .007;
const vec2 DRAG = vec2(.29, .17);
const float ROOT_COMB = .23;
const vec2 TIP_FLEX = vec2(.25, 1.35);
const vec2 TIP_COMB = vec2(.85, .31);
const float PRESS_RETRACTION = .29;
const float PRESS_INSET = .036;
const float TIP_LOFT = .047;
const float TIP_SCATTER = .37;
const float TIP_ALPHA = .29;
const vec2 OPACITY = vec2(.35, .48);
const float DENSITY_FADE = .12;

void main() {
  float t = section();
  vec4 profile = profileAt(aTraits.w);
  vec2 base = aRoot * (profile.x / mix(profile.x, 1., length(aRoot)));
  vec4 surface = volume(base, profile);
  vec2 dir = aGuide.xy + (surface.xy - aRoot) * (length(aGuide.xy) * SURFACE_TURN);
  vec2 across = vec2(dir.y, -dir.x);
  dir = mix(dir, dir * NAP_GUIDE.x + across * (aGuide.w - .5) * NAP_GUIDE.y, uCompact);
  vec2 p, tangent;
  float loft = strand(t, dir, optical(CURVATURE), p, tangent);

  vec4 touch = deformation(world(base + shift(base)));
  vec2 comb = transpose(rotation()) * touch.xy;
  float flex = FLEX.x + FLEX.y * aTraits.z;
  float beat = uTime * (FLUTTER_RATE.x + aTraits.z) + aGuide.w * TAU;
  vec2 flutter = vec2(sin(beat - base.y * FLUTTER_PHASE.x),
                      -cos(beat * FLUTTER_RATE.y + base.x * FLUTTER_PHASE.y)) * FLUTTER;
  vec2 puff = surface.xy * (PUFF * sin(uTime * PUFF_PHASE.x - PUFF_PHASE.y * t));
  vec2 loose = (uDrift * (DRAG.x + DRAG.y * t) + flutter + puff) * flex;
  vec2 tip = comb * (TIP_COMB.x + TIP_COMB.y * aGuide.w) - dir * (PRESS_RETRACTION * touch.z);
  tip *= min(TIP_FLEX.y, flex + TIP_FLEX.x);
  p += base + shift(base + p) + ROOT_COMB * comb + tip * t + loose * t * t - surface.xy * PRESS_INSET * touch.z;
  tangent += tip + loose * 2. * t;
  float coverage = extrude(p, tangent, t, uPixel * PIXEL_PAD);

  vec3 rgb = lit(surface, axis(tangent), loft + TIP_LOFT * t, t * TIP_SCATTER, touch.zw);
  float opacity = (OPACITY.x + OPACITY.y * aTraits.z) * (1. - TIP_ALPHA * t * t);
  float visible = smoothstep(0., max(1., DENSITY_FADE * uGroom.z), uGroom.z - float(gl_InstanceID));
  vColor = vec4(rgb, opacity * coverage * visible);
  gl_Position = vec4(world(p) / uScreen, 0., 1.);
}
`});var sa={};Te(sa,{createPlush:()=>Jl});function Ql(t,e,o){let{x:n,y:r,width:s,height:c,matrix:a,points:u}=e,[i,l,f,d]=a,p=i*d-l*f,h=Math.abs(p)>Number.EPSILON?1/p:0;t.set("uFeltBasis",d*h,-l*h,-f*h,i*h),t.set("uFeltPose",n,r,s,c),t.setInt("uEyeIndex",o);let m=u[0],g=u[Math.floor(u.length/2)],A=((m.x+g.x-2*n)*l-(m.y+g.y-2*r)*i)*h,E=(s-c)/2,T=E>0&&Math.abs(A)>jl,C=T?2*Math.atan(A/E):0,N=T?2*A/(E*E+A*A):0;t.set("uFeltArc",A/2,E,N,C)}function Jl(t,e){let o=ao(t);try{return t0(t,e,o)}catch(n){throw o.dispose(),n}}function t0(t,e,o){let n=o.program(ft,$s),r=o.program(lo,Vs),s=o.program(ta,Qs),c=o.texture(q,1,t.RGBA32F),a=o.texture(dt,dt,t.RGBA8),u=Ws(t,e,o),i=Xs(t),l=ys();function f(h,m){t.activeTexture(t.TEXTURE0+h),t.bindTexture(t.TEXTURE_2D,m)}function d(h,m,g,A){let{transform:E,eyes:T}=h;if(!T.length)return;let C=Math.max(Yl,2*g/Math.min(E.scaleX,E.scaleY));e.place(n,E,g),n.set("uCompact",A);for(let[N,I]of T.entries())e.uploadPath(n,I.points,C),Ql(n,I,N),n.set("tint",...m.eyes),t.drawArrays(t.TRIANGLE_STRIP,0,4)}function p(h,m,g,A){let{clock:E}=A,{transform:T}=h,C=Math.sqrt(T.scaleX*T.scaleY),N=3.05*C/g,I=T.scaleX*An,L=T.scaleY*An,y=g/Math.min(I,L),S=l(A,T),w=ve(A.size*C,$l,Zl);f(0,u.texture),f(1,c);let P=i(h.body.radii,T);f(2,a),S.field&&t.texSubImage2D(t.TEXTURE_2D,0,0,0,dt,dt,t.RGBA,t.UNSIGNED_BYTE,S.field);function F(k){k.use(),k.setInt("uProfile",1),k.setInt("uField",2),k.setInt("uContact",S.field?1:0),k.set("uScreen",t.drawingBufferWidth*g/2,-t.drawingBufferHeight*g/2),k.set("uScene",T.x,T.y,I,L),k.set("uTurn",Math.cos(T.roll),Math.sin(T.roll)),k.set("uTime",E),k.set("uDrift",...S.drift),k.set("uPixel",y),k.set("uCompact",w),k.set("uColor",...m.body)}F(r),r.setInt("uCoat",0),r.set("uShadow",T.x,T.y+P*An+Vl*L,I,Kl*(1-w)*Z(L)),t.drawArrays(t.TRIANGLES,0,3),F(s),u.drawGuards(s,N,w),t.activeTexture(t.TEXTURE0),e.bind(),d(h,m,g,w)}return{drawBody:p,dispose:o.dispose}}var Yl,An,Vl,Kl,jl,na,ra,oa,$l,Zl,aa=W(()=>{j();V();Dt();_s();qs();kt();Ys();un();Ks();Zs();Js();ea();pn();Yl=.08,An=.905,Vl=.165,Kl=.43,jl=1e-6,na=220,ra=560,oa=.9,$l=Math.sqrt(na*ra),Zl=2*Math.log(oa/(1-oa))/Math.log(ra/na)});function po(t,e,o,n,r,s){let{transform:c,body:a}=o,u={...c,scaleX:c.scaleX*s,scaleY:c.scaleY*s},i=r/Math.min(u.scaleX,u.scaleY),l=Math.max(...a.radii)+e0+Rt*i;return t.place(e,u,r),e.set("bounds",0,0,l,l),e.setArray("radii",a.radii,4),e.set("uColor",...n),e.set("uPixel",i),{pose:u,localPixel:i}}var e0,bn=W(()=>{j();e0=.28});var ho,Tn=W(()=>{j();ho=`#version 300 es
precision highp float;
precision highp int;

const int SAMPLE_COUNT = ${q};
const float TAU = ${J};
const float STEP = TAU / float(SAMPLE_COUNT);
const vec2 TURN = vec2(cos(STEP), sin(STEP));
const float ANGLE_EPSILON = 1e-8;
const float MIN_EDGE_SQUARED = 1e-12;
const float BAND = .51;
const int SPAN = 13;
const float AA_WIDTH = .69;

in vec2 p;
uniform vec4 radii[SAMPLE_COUNT / 4];
uniform vec3 uColor;
uniform float uPixel;
out vec4 result;

float coverage(float distance) {
  float w = AA_WIDTH * uPixel;
  return 1. - smoothstep(-w, w, distance);
}

float sampleAt(int i) {
  int wrapped = i & (SAMPLE_COUNT - 1);
  return radii[wrapped >> 2][wrapped & 3];
}

float edgeDistance(vec2 q) {
  float index = atan(q.y, q.x + ANGLE_EPSILON) / STEP;
  int mid = int(floor(index));
  float r = length(q);
  float delta = r - mix(sampleAt(mid), sampleAt(mid + 1), fract(index));
  if (abs(delta) > BAND) return delta;

  int start = mid - SPAN;
  float phase = (float(start) - index) * STEP;
  vec2 axis = vec2(cos(phase), sin(phase));
  vec2 a = axis * sampleAt(start) - vec2(r, 0.);
  float nearest = delta * delta;
  for (int k = 1; k <= 2 * SPAN + 1; ++k) {
    axis = mat2(TURN, vec2(-TURN.y, TURN.x)) * axis;
    vec2 b = axis * sampleAt(start + k) - vec2(r, 0.);
    vec2 stepVector = b - a;
    float t = clamp(-dot(a, stepVector) / max(dot(stepVector, stepVector), MIN_EDGE_SQUARED), 0., 1.);
    vec2 offset = a + stepVector * t;
    nearest = min(nearest, dot(offset, offset));
    a = b;
  }
  return sign(delta) * sqrt(nearest);
}
`});var ia,ca=W(()=>{j();Tn();ia=ho+`
const vec3 PINK = vec3(1., .53, .77);
const vec3 LILAC = vec3(.78, .68, 1.);
const vec3 SKY = vec3(.53, .84, 1.);
const vec3 MINT = vec3(.51, 1., .87);
const vec3 HONEY = vec3(1., .90, .63);
const vec3 ROSE = vec3(1., .62, .75);
const vec2 LILAC_RANGE = vec2(.015, .32);
const vec2 SKY_RANGE = vec2(.23, .51);
const vec2 MINT_RANGE = vec2(.43, .69);
const vec2 HONEY_RANGE = vec2(.615, .86);
const vec2 ROSE_RANGE = vec2(.78, 1.);
const vec3 PAPER = vec3(1., .997, 1.);
const vec3 PAPER_EDGE = vec3(.785, .765, .863);
const vec3 SHADOW = vec3(.11, .063, .235);
const vec3 PEARL = vec3(.81, .78, 1.);
const vec2 SPECTRUM = vec2(.39, .29);
const vec2 SHINE = vec2(.92, .39);
const float DRIFT = .095;
const float TILT = .43;
const float GLINT_SPEED = 1.08;
const float GLINT_RANGE = .54;
const float GLINT_CENTER = -.42;
const float GLINT_TILT = 1.35;
const float GLOSS = .49;
const vec3 MAIN_GLINT = vec3(0., .037, .81);
const vec3 MAIN_GLOW = vec3(-.147, .101, .64);
const vec3 SECOND_GLINT = vec3(.54, .019, .38);
const vec3 SECOND_GLOW = vec3(.66, .17, .47);
const vec3 HUE_AXIS = vec3(.57735027);
const float HUE_SWEEP = 1.12;
const vec2 DYE_RANGE = vec2(.595, .812);
const vec3 SILVER = vec3(.69, .72, .79);
const float SILVER_TINT = .32;
const vec2 SILVER_MIDTONES = vec2(.46, .59);
const float SILVER_CHROMA = .035;
const float SILVER_CONTRAST = .54;
const float SILVER_LIFT_LIMIT = .05;
const float SHADOW_FADE = .12;
const float OPAL_MIX = .074;
const float PEARL_LIGHT = .062;
const float FULL_CHROMA = .16;
const float INK_FADE = .32;
const float INK_HIGHLIGHT = .14;
const float INK_WEIGHT = .027;
const float MIN_INK_PX = .64;
const float EDGE_WIDTH = .018;
const float EDGE_SHINE = .5;
const float DOT_PITCH = .05;
const float DOT_SIZE = .28;
const float DOT_INK = .19;
const vec2 DOT_SLOPE = vec2(.31, .95);
const vec2 PRINT_RANGE = vec2(.09, .79);
const vec2 DOT_FADE = vec2(.19, .5);
const int STAR_COUNT = 3;
const int MAX_PATH_POINTS = ${it};
const float STAR_GAP = .015;
const float MIN_GAP_PX = .75;
const float STAR_STROKE = .011;
const float STAR_STRETCH = 1.18;
const float STAR_CURVE = 1.35;
const float STAR_PULSE = .075;
const float STAR_SPEED = 2.15;
const vec2 STAR_FADE = vec2(1.5, 4.);
const vec2 CAST_OFFSET = vec2(.008, .045);
const float CAST_SPREAD = .095;
const float CAST_DEPTH = .23;
const float CONTACT_DEPTH = .28;
const float CONTACT_SPREAD = .034;
const float PAPER_LIP = .014;
const float PAPER_BEVEL = .012;
const float FOLD_SHADOW = .46;
const float FOLD_SPREAD = .106;
const float FOLD_SOFTNESS = .06;
const float FOLD_TINT = .19;
const float FOLD_RANGE = .36;
const float FOLD_BRIGHT = .089;
const float FOLD_DARK = .032;
const float FOLD_RIM = .009;
const float BACK_LIGHT = .32;
const float CREASE_SHADE = .28;
const float EDGE_TINT = .66;
const float EDGE_GLINT = .68;
uniform vec3 uInk;
uniform vec4 uStars[STAR_COUNT];
uniform vec4 uPaths[MAX_PATH_POINTS];
uniform vec3 uEyes[2];
uniform vec2 uCounts;
uniform vec4 uFold;
uniform vec2 uLight;

float bell(float x, float width) {
  float t = x / width;
  return exp(-t * t);
}

vec3 iridescence(float t) {
  vec3 color = mix(PINK, LILAC, smoothstep(LILAC_RANGE.x, LILAC_RANGE.y, t));
  color = mix(color, SKY, smoothstep(SKY_RANGE.x, SKY_RANGE.y, t));
  color = mix(color, MINT, smoothstep(MINT_RANGE.x, MINT_RANGE.y, t));
  color = mix(color, HONEY, smoothstep(HONEY_RANGE.x, HONEY_RANGE.y, t));
  color = mix(color, ROSE, smoothstep(ROSE_RANGE.x, ROSE_RANGE.y, t));
  float high = max(uColor.r, max(uColor.g, uColor.b));
  float low = min(uColor.r, min(uColor.g, uColor.b));
  float spread = high - low;
  float value = (high + low) * .5;
  float silver = smoothstep(0., INK_FADE, min(value, 1. - value));
  vec3 ink = mix(color, PAPER, value * INK_HIGHLIGHT);
  float middle = (SILVER_MIDTONES.x + SILVER_MIDTONES.y) * .5;
  float anchor = clamp(value, SILVER_MIDTONES.x, SILVER_MIDTONES.y);
  float pivot = mix(anchor, middle, smoothstep(0., SILVER_CHROMA, spread));
  float tone = min((value - pivot) * SILVER_CONTRAST, SILVER_LIFT_LIMIT);
  float weight = tone < 0. ? smoothstep(0., SHADOW_FADE, value) : silver;
  vec3 metal = mix(ink, mix(SILVER, color, SILVER_TINT), silver) + tone * weight;
  float phase = (t - .5) * HUE_SWEEP;
  vec3 neutral = HUE_AXIS * dot(HUE_AXIS, uColor);
  vec3 pigment = neutral + (uColor - neutral) * cos(phase) + cross(HUE_AXIS, uColor) * sin(phase);
  float intensity = mix(DYE_RANGE.x, DYE_RANGE.y, spread);
  vec3 dye = mix(PAPER, clamp(pigment, 0., 1.), intensity + PEARL_LIGHT * cos(TAU * t));
  return mix(metal, mix(dye, color, OPAL_MIX), smoothstep(0., FULL_CHROMA, spread));
}

float halftone() {
  float footprint = uPixel / DOT_PITCH;
  float amount = smoothstep(PRINT_RANGE.x, PRINT_RANGE.y, dot(DOT_SLOPE, p));
  vec2 uv = p / DOT_PITCH;
  uv.x += .5 * mod(floor(uv.y), 2.);
  float d = length(fract(uv) - .5);
  float width = footprint * AA_WIDTH;
  float dots = 1. - smoothstep(-width, width, d - DOT_SIZE * amount);
  return dots * amount * (1. - smoothstep(DOT_FADE.x, DOT_FADE.y, footprint));
}

float band(float phase, vec3 profile) {
  return profile.z * bell(phase - profile.x, profile.y);
}

vec3 foil(float edge) {
  float shift = sin(uLight.x * GLINT_SPEED);
  float hue = dot(p, SPECTRUM) + .5 - DRIFT * shift - TILT * uLight.y;
  vec3 color = iridescence(hue);
  color = mix(color, uInk, DOT_INK * halftone());
  float shine = dot(p, SHINE) - GLINT_CENTER - GLINT_RANGE * shift - GLINT_TILT * uLight.y;
  float ribbon = band(shine, MAIN_GLINT) + band(shine, MAIN_GLOW);
  ribbon += band(shine, SECOND_GLINT) + band(shine, SECOND_GLOW);
  float sheen = GLOSS * ribbon + EDGE_SHINE * bell(edge + EDGE_WIDTH, EDGE_WIDTH);
  return mix(color, PAPER, sheen);
}

vec2 eyePoint(int side, int index) {
  vec4 pair = uPaths[index];
  return side == 0 ? pair.xy : pair.zw;
}

float printMask() {
  float gap = max(STAR_GAP, MIN_GAP_PX * uPixel);
  float reach = gap + AA_WIDTH * uPixel;
  float nearest = reach * reach;
  for (int side = 0; side < 2; ++side) {
    int n = int(uCounts[side]);
    vec3 eye = uEyes[side];
    if (n == 0 || length(p - eye.xy) > eye.z + reach) continue;
    vec2 a = eyePoint(side, n - 1);
    for (int i = 0; i < n; ++i) {
      vec2 b = eyePoint(side, i);
      vec2 edge = b - a;
      float t = clamp(dot(p - a, edge) / max(dot(edge, edge), MIN_EDGE_SQUARED), 0., 1.);
      vec2 offset = p - a - edge * t;
      nearest = min(nearest, dot(offset, offset));
      a = b;
    }
  }
  return 1. - coverage(sqrt(nearest) - gap);
}

vec3 printStars(vec3 color) {
  for (int i = 0; i < STAR_COUNT; ++i) {
    vec4 star = uStars[i];
    float pulse = 1. + STAR_PULSE * sin(STAR_SPEED * uLight.x + star.w);
    float r = star.z * pulse;
    vec2 q = abs(p - star.xy) / vec2(1., STAR_STRETCH);
    float c = r * STAR_CURVE;
    vec2 tip = vec2(max(q.x, q.y) - r, min(q.x, q.y));
    float d = tip.x * c > tip.y * (c - r)
      ? length(tip)
      : length(vec2(c - r, c)) - length(q - c);
    float stroke = coverage(d - STAR_STROKE);
    float fade = smoothstep(STAR_FADE.x, STAR_FADE.y, r / uPixel);
    if (stroke > 0. && fade > 0.) {
      vec3 print = mix(mix(color, uInk, stroke), PAPER, coverage(d));
      color = mix(color, print, fade * printMask());
    }
  }
  return color;
}

vec3 corner(vec3 color, float crease, float paper) {
  if (crease < -FOLD_RANGE || crease > uPixel) return color;
  vec2 reflected = p - 2. * crease * uFold.xy;
  float edge = edgeDistance(reflected) - paper;
  float shadow = 1. - smoothstep(-FOLD_SOFTNESS, FOLD_SPREAD, edge);
  color = mix(color, SHADOW, FOLD_SHADOW * shadow);
  vec3 back = mix(PEARL, clamp(uColor + BACK_LIGHT, 0., 1.), FOLD_TINT);
  float light = smoothstep(0., FOLD_BRIGHT, -crease);
  back = mix(back, PAPER, light);
  back = mix(back, SHADOW, CREASE_SHADE * bell(crease, FOLD_DARK));
  back = mix(back, PEARL, EDGE_TINT * bell(edge + FOLD_DARK, FOLD_DARK));
  back = mix(back, PAPER, EDGE_GLINT * bell(edge, FOLD_RIM));
  return mix(color, back, coverage(edge));
}

void main() {
  float edge = edgeDistance(p);
  float paper = uFold.w;
  float crease = dot(p, uFold.xy) - uFold.z;
  float cut = max(edge - paper, crease);
  float shadow = 0.;
  if (cut > -uPixel && cut < CAST_SPREAD + length(CAST_OFFSET)) {
    float castEdge = max(edgeDistance(p - CAST_OFFSET) - paper, crease - dot(CAST_OFFSET, uFold.xy));
    shadow = CAST_DEPTH * (1. - smoothstep(-CAST_SPREAD, CAST_SPREAD, castEdge));
    shadow += CONTACT_DEPTH * (1. - smoothstep(0., CONTACT_SPREAD, cut));
  }
  float ink = max(INK_WEIGHT, min(paper * .5, uPixel * MIN_INK_PX));
  vec3 stock = mix(PAPER_EDGE, PAPER, smoothstep(0., PAPER_BEVEL, paper - edge));
  vec3 printColor = mix(uInk, printStars(foil(edge)), coverage(edge));
  vec3 color = mix(stock, printColor, coverage(edge - ink));
  color = corner(color, crease, paper);
  float lip = cut - PAPER_LIP * smoothstep(0., 1., p.y);
  float alpha = coverage(lip);
  color = mix(PAPER_EDGE, color, coverage(cut));
  float shade = (1. - alpha) * shadow;
  result = vec4(color * alpha + SHADOW * shade, alpha + shade);
}
`});var ha={};Te(ha,{createSticker:()=>l0});function c0(t,e){let{radii:o}=t.body,n=0,r=0;for(let u=0;u<q;u++)n=Math.max(n,o[u]*s0[u]);for(let u of t.eyes)for(let i of u.points)r=Math.max(r,i.x*fa+i.y*da);let s=n+ua,c=n0+a0*Math.sin(e*i0+t.transform.roll),a=Math.max(s-c,(s+r+r0)/2);return[fa,da,a,ua]}function l0(t,e){let o=ut(t,ft,ia),n=new Float32Array(pa.length*4),r=new Float32Array(it*4);function s(a){if(o.set("uCounts",a[0]?.points.length??0,a[1]?.points.length??0),!!a.length){for(let[u,i]of a.entries()){let l=0;for(let f=0;f<i.points.length;f++){let{x:d,y:p}=i.points[f],h=4*f+2*u;r[h]=d,r[h+1]=p,l=Math.max(l,(d-i.x)**2+(p-i.y)**2)}o.set(`uEyes[${u}]`,i.x,i.y,Math.sqrt(l))}o.setArray("uPaths",r,4)}}function c(a,u,i,l){let{pose:f,localPixel:d}=po(e,o,a,u.body,i,o0),{clock:p}=l;o.set("uInk",...la),o.set("uFold",...c0(a,p)),o.set("uLight",p,f.roll),s(a.eyes);for(let[h,[m,g,A,E]]of pa.entries()){let T=nt(m),C=g*a.body.radii[Math.round(T/J*q)],N=Math.cos(T)*C,I=Math.sin(T)*C;n.set([N,I,A,E],h*4)}if(o.setArray("uStars",n,4),t.drawArrays(t.TRIANGLE_STRIP,0,4),a.eyes.length){e.place(e.path,f,i);for(let h of a.eyes)e.drawPath(h.points,la,Rt*d)}}return{drawBody:c,dispose:o.dispose}}var o0,la,ua,n0,r0,Cn,fa,da,s0,a0,i0,pa,ma=W(()=>{j();V();Pt();Dt();bn();ca();o0=.923,la=[.102,.073,.195],ua=.103,n0=.185,r0=.09,Cn=nt(35),fa=Math.cos(Cn),da=Math.sin(Cn),s0=Float32Array.from({length:q},(t,e)=>Math.cos(e*J/q-Cn)),a0=.012,i0=1.6,pa=[[219,.713,.093,0],[235,.759,.041,1],[111,.7,.072,2]]});var mo,xn=W(()=>{mo=`
const float DIODE_RADIUS = .342;
const float DIODE_AA = .68;
const float LENS_TILT = .12;
const float LENS_GAIN = .23;
const float LENS_POWER = 15.;
uniform vec3 uGrid;

vec2 withinCell() {
  return fract(p / uGrid.x + .5) - .5;
}

float disk(float r, float radius) {
  float w = DIODE_AA * uGrid.y;
  return 1. - smoothstep(radius - w, radius + w, r);
}

float lens(vec2 uv) {
  vec2 highlight = uv + LENS_TILT;
  return 1. + LENS_GAIN * exp(-LENS_POWER * dot(highlight, highlight));
}
`});var Ea,ga=W(()=>{Tn();xn();Ea=ho+mo+`
const float RIM = .034;
const float TRIM = .009;
const float THICKNESS = .027;
const float SHADOW_WIDTH = .065;
const float SHADOW_DEPTH = .27;
const float GLASS_INSET = .03;
const float EDGE_FALLOFF = .10;
const vec3 GRAPHITE = vec3(.034, .037, .066);
const vec3 METAL = vec3(.43, .44, .52);
const vec2 LIGHT = vec2(-.52, -.85);
const vec2 REFLECTION = vec2(-.32, -.95);
const float REFLECTION_BIAS = .38;
const float REFLECTION_SHARPNESS = 10.;
const float REFLECTION_STRENGTH = .29;
const float GLASS_TINT = .064;
const float GLASS_REFLECTION = .088;
const float PANEL_GLOW = .039;
const float LAMP_TINT = .044;
const float LAMP_BASE = .031;
const float LAMP_FALLOFF = .22;
const float LAMP_COVERAGE = .38;
const float BEZEL_TINT = .15;
const float BEZEL_SHADE = .25;
const float EDGE_LIGHT = .42;
const float GRAZE = .19;
const float GLINT = .21;
const float GLINT_POWER = 16.;
const float RECESS = .52;
const float SHELL = .31;
const float SIDE = .048;
uniform float uRoll;

vec3 glass(float edge) {
  vec2 uv = withinCell();
  float r = length(uv);
  vec2 center = p - uv * uGrid.x;
  float sweep = dot(REFLECTION, p) - REFLECTION_BIAS - uRoll;
  float light = smoothstep(0., 1., sweep) + REFLECTION_STRENGTH * exp(-REFLECTION_SHARPNESS * sweep * sweep);
  vec3 panel = GRAPHITE + uColor * GLASS_TINT;
  panel += GLASS_REFLECTION * light;
  panel += PANEL_GLOW * smoothstep(0., 1., dot(p, -REFLECTION));
  vec3 sites = LAMP_BASE + uColor * LAMP_TINT;
  float visible = smoothstep(GLASS_INSET, EDGE_FALLOFF, -edge);
  float lamp = disk(r, DIODE_RADIUS) * lens(uv);
  float contrast = 1. + LAMP_FALLOFF * dot(REFLECTION, center);
  panel += sites * contrast * visible * mix(LAMP_COVERAGE, lamp, uGrid.z);
  return panel * mix(RECESS, 1., smoothstep(0., EDGE_FALLOFF, -edge));
}

void main() {
  float edge = edgeDistance(p);
  vec2 normal = vec2(dFdx(edge), -dFdy(edge));
  normal /= max(length(normal), ANGLE_EPSILON);
  float facing = dot(normal, LIGHT);
  float light = BEZEL_SHADE + EDGE_LIGHT * (.5 + .5 * facing);
  light += GLINT * pow(abs(facing), GLINT_POWER);
  vec3 metal = METAL + BEZEL_TINT * uColor;
  vec3 finish = metal * (light + GRAZE * abs(facing));
  float outer = edge - RIM;
  float trim = coverage(outer + TRIM) - coverage(edge - TRIM);
  finish = min(finish + trim * light * metal, vec3(1.));
  vec3 color = mix(finish, glass(edge), coverage(edge));
  float side = outer;
  if (outer > -uPixel && outer < THICKNESS + SHADOW_WIDTH) {
    side = min(side, edgeDistance(p - vec2(0., THICKNESS)) - RIM);
  }
  vec3 casing = mix(GRAPHITE + SIDE * uColor, finish * SHELL, 1. - max(0., normal.y));
  color = mix(casing, color, coverage(outer));
  float mask = coverage(side);
  float shadow = SHADOW_DEPTH * (1. - smoothstep(-SHADOW_WIDTH, SHADOW_WIDTH, side));
  result = vec4(color * mask, mask + (1. - mask) * shadow);
}
`});var Aa,ba=W(()=>{fo();xn();Aa=he+mo+`
const float CELL_FILTER = .76;
const float LIT_RADIUS = .389;
const float BLOOM_RADIUS = .12;
const float BLOOM_GAIN = .21;
const float NEAR_GAIN = .092;
const float NEAR_RADIUS = .044;
const float EMITTER_GAIN = .99;
const float CORE_GAIN = .61;
const float CORE_FALLOFF = 9.;
const float EDGE_GAIN = .235;
const float ICON_HIGHLIGHT = .64;
const float MIN_STROKE_PX = .13;

void main() {
  vec2 uv = withinCell();
  float pitch = uGrid.x;
  float pixel = pitch * uGrid.y;
  float detail = uGrid.z;
  vec2 offset = uv * pitch * detail;
  vec2 normal;
  float edge = distanceToPath(p - offset, normal);
  float shell = max(0., edge + sign(edge) * dot(normal, offset));
  float w = mix(ANTIALIAS_HALF_WIDTH * pixel, CELL_FILTER * pitch, detail);
  float power = 1. - smoothstep(-w, w, edge - (1. - detail) * MIN_STROKE_PX * pixel);
  float r = length(uv);
  float near = 1. - smoothstep(0., NEAR_RADIUS, shell);
  float bloom = 1. - smoothstep(0., BLOOM_RADIUS, shell);
  float glow = BLOOM_GAIN * bloom * bloom + NEAR_GAIN * near;
  float led = power * mix(1., disk(r, LIT_RADIUS), detail);
  float hot = CORE_GAIN * power * mix(1., exp(-CORE_FALLOFF * r * r), detail);
  vec3 peak = vec3(max(tint.r, max(tint.g, tint.b)));
  vec3 light = mix(tint * EMITTER_GAIN * lens(uv), peak, hot + EDGE_GAIN * power);
  light = mix(mix(tint, peak, ICON_HIGHLIGHT), light, detail);
  vec3 rgb = mix(glow * tint, light, led);
  result = vec4(rgb, glow + led * (1. - glow));
}
`});var xa={};Te(xa,{createMatrix:()=>S0});function I0(t){let e=Math.max(...t),o=Math.min(...t),n=(e+o)/2,r=e-o,s=1-U(r,0,C0),c=s*(1-U(n,0,Ta)),a=s*U(n,1-Ta,1),u=(1-c-a)*O(b0,T0,n),i=U(r,0,x0),l=e===0?0:O(y0,1,e)/e,f=o*(1-U(r,0,v0));function d(p){let h=g0[p]*c+A0[p]*a+u,m=t[p]*l-(e-t[p])*f;return O(h,m,i)}return[d(0),d(1),d(2)]}function w0(t){return Math.hypot(2/u0,f0*3.05/(t*Ca))}function S0(t,e){let o=ut(t,ft,Ea),n;try{n=ut(t,ft,Aa)}catch(c){throw o.dispose(),c}function r(c,a,u,i){let l=I0(a.body),f=O(_0,1,Math.max(...a.body)),d=[l[0]*f,l[1]*f,l[2]*f],{pose:p,localPixel:h}=po(e,o,c,d,u,Ca),m=w0(i.size),g=U(m/h,h0,m0),A=U(1/m,d0,p0)*g;if(o.set("uGrid",m,h/m,g),o.set("uRoll",p.roll),t.drawArrays(t.TRIANGLE_STRIP,0,4),c.eyes.length){e.place(n,p,u),n.set("uGrid",m,h/m,A);for(let E of c.eyes)e.uploadPath(n,E.points,E0+h),n.set("tint",...l),t.drawArrays(t.TRIANGLE_STRIP,0,4)}}function s(){n.dispose(),o.dispose()}return{drawBody:r,dispose:s}}var Ca,u0,f0,d0,p0,h0,m0,E0,g0,A0,Ta,b0,T0,C0,x0,v0,y0,_0,va=W(()=>{V();Pt();Dt();bn();ga();ba();Ca=.972,u0=56,f0=2.3,d0=6,p0=16,h0=1.4,m0=3.1,E0=.12,g0=[.69,.84,1],A0=[.32,.73,1],Ta=.34,b0=.66,T0=.92,C0=.045,x0=.08,v0=.16,y0=.68,_0=.4});var wu={};Te(wu,{apply:()=>_u,inject:()=>Iu});module.exports=Ri(wu);var D=require("react");j();j();V();var Ni=80,Li=2.2,Oi=.185,Pi=.4,Di=.24,Mi=.24,Fi=.5,ki=.25,Gi=.04,Hi=.38,Ui=.6;function at(t,e,o=0,n=0,r=0,s=0){return{width:t,height:e,tilt:o,bend:n,dy:r,oval:s,open:1}}function ct(t,e,o=0,n=0,r=0,s=0){return[at(t,e,o,n,r,s),at(t,e,-o,n,r,s)]}function Et([t,e,o],n,r){return{gaze:{yaw:t,pitch:e,roll:o},gap:n,eyes:r}}function ye(t,e,o){return{width:O(t.width,e.width,o),height:O(t.height,e.height,o),tilt:O(t.tilt,e.tilt,o),open:O(t.open,e.open,o),bend:O(t.bend??0,e.bend??0,o),oval:O(t.oval??0,e.oval??0,o),dy:O(t.dy??0,e.dy??0,o)}}function Io(t,e,o){return{yaw:O(t.yaw,e.yaw,o),pitch:O(t.pitch,e.pitch,o),roll:O(t.roll,e.roll,o)}}function Kn(t,e,o){return{gaze:Io(t.gaze,e.gaze,o),gap:O(t.gap,e.gap,o),eyes:[ye(t.eyes[0],e.eyes[0],o),ye(t.eyes[1],e.eyes[1],o)]}}function wo(t,e){let o=ve(e,Ni,Li),n=o*Di;function r(u){let{width:i,height:l,bend:f=0}=u,d=Math.min(i,l),p=d*o*Mi*(1-U(d,Oi,Pi)),h=1-U(i-l,0,Fi),m=1+n*h,g=i*m+p*h,A=U(i-l,0,ki)*U(Math.abs(f),0,Gi),E=l*(1+n)+p*(1-Hi*A),T=Math.max(0,i-l),C=O(g,E+T,A);return{...u,width:C,height:E,bend:f*O(m,1,A)}}let s=r(t.eyes[0]),c=r(t.eyes[1]),a=s.width+c.width-t.eyes[0].width-t.eyes[1].width;return{...t,gaze:t.gaze,eyes:[s,c],gap:Math.min(xe,t.gap+Ui*a/2)}}function Bi(t,e){if(!t||typeof t!="object"||Array.isArray(t))throw new TypeError(`Expected an object for ${e}`)}function gt(t,e,o){Bi(t,o);for(let n of Object.keys(t))if(!e.includes(n))throw new TypeError(`Unknown ${o} field "${n}"`)}function At(t,e,o=-1/0,n=1/0){if(!Number.isFinite(t)||t<o||t>n)throw new RangeError(`Invalid ${e}: ${t}`);return t}function bt(t){let e=new Map(t.map(n=>[n.id,n]));function o(n){return e.get(n)}return o}var zi=["width","height","tilt","open","bend","dy","oval"],Wi=[{id:"natural",...Et([12,8,-4],.535,ct(.216,.453))},{id:"focus",...Et([0,-5,0],.45,ct(.245,.218,0,0,.005,.84))},{id:"curious",...Et([11,11,-7],.605,[at(.366,.51,0,0,0,.66),at(.195,.245,0,0,-.055,.78)])},{id:"unsure",...Et([-5,0,3],.584,[at(.397,.142,-18,0,-.109),at(.244,.382,0,0,.058,.25)])},{id:"smile",...Et([0,3,0],.674,ct(.478,.134,0,.108,-.072))},{id:"surprise",...Et([0,3,0],.762,ct(.422,.422,0,0,.04,1))},{id:"concern",...Et([0,-12,0],.588,ct(.42,.15,-34,-.022,.06))},{id:"firm",...Et([0,1,0],.732,ct(.422,.16,33,0,.03))},{id:"drowsy",...Et([-5,-10,5],.644,ct(.42,.144,0,-.05,.115))}],jn={center:Object.freeze({yaw:0,pitch:0,roll:0}),up:Object.freeze({yaw:28.49,pitch:28.62,roll:-13}),side:Object.freeze({yaw:-30,pitch:3,roll:4})},qi=Object.freeze(Wi.map(Xi)),So="natural",Qn=bt(qi),$n=Symbol("expression");function Xi(t){return Object.freeze(t.gaze),Object.freeze(t.eyes[0]),Object.freeze(t.eyes[1]),Object.freeze(t.eyes),Object.freeze(t)}function _e(t){return $n in t?t[$n]:void 0}function Ie(t){return("id"in t&&typeof t.id=="string"?Qn(t.id):void 0)?.id??So}function Se(t,e){return t===e||t.yaw===e.yaw&&t.pitch===e.pitch&&t.roll===e.roll}function Zn(t,e){return t===e||zi.every(o=>t[o]===e[o])}function Re(t,e){if(t===e)return!0;let o=_e(t),n=_e(e);return t.gap===e.gap&&Zn(t.eyes[0],e.eyes[0])&&Zn(t.eyes[1],e.eyes[1])&&(o?.preset??Ie(t))===(n?.preset??Ie(e))&&o?.blink===n?.blink&&o?.amplitude===n?.amplitude&&o?.durationScale===n?.durationScale}function we(t){return!!t&&Number.isFinite(t.width)&&t.width>0&&Number.isFinite(t.height)&&t.height>0&&Number.isFinite(t.open)&&t.open>=0&&t.open<=1&&Number.isFinite(t.tilt)&&(t.bend===void 0||Number.isFinite(t.bend))&&(t.dy===void 0||Number.isFinite(t.dy))&&(t.oval===void 0||Number.isFinite(t.oval)&&t.oval>=0&&t.oval<=1)}function Jn(t){return!!t&&Number.isFinite(t.yaw)&&Number.isFinite(t.pitch)&&Number.isFinite(t.roll)}function Yi(t,e){gt(e,["yaw","pitch","roll"],"gaze");let o={...t,...e};if(!Jn(o))throw new RangeError("Expected finite gaze angles");return o}function tr(t){return typeof t=="string"?Qn(t):t&&Number.isFinite(t.gap)&&t.gap>0&&t.gap<=xe&&Jn(t.gaze)&&Array.isArray(t.eyes)&&t.eyes.length===2&&we(t.eyes[0])&&we(t.eyes[1])?t:void 0}function er(t,e){if(e==="auto")return t;if(typeof e=="string"&&!Object.hasOwn(jn,e))throw new TypeError("Invalid view");let o=typeof e=="string"?jn[e]:Yi(t.gaze,e);return{...t,gaze:o,gap:t.gap,eyes:t.eyes}}j();function Ne(t,e){let o=[];for(let n=0;n<t.length-1;n+=3){let r=t[n],s=t[n+1],c=t[n+2],a=t[n+3];for(let u=0;u<e;u++){let i=u/e,l=1-i,f=l**3,d=3*i*l**2,p=3*i**2*l,h=i**3;o.push({x:f*r.x+d*s.x+p*c.x+h*a.x,y:f*r.y+d*s.y+p*c.y+h*a.y})}}return o}function or(t){let e=t.replace(/([MCLZ])/g," $1 ").trim().split(/[\s,]+/);if(e[0]!=="M"||e.at(-1)!=="Z")throw new Error("Expected a closed SVG path");let o=1;function n(){let u=Number(e[o++]),i=Number(e[o++]);if(!Number.isFinite(u)||!Number.isFinite(i))throw new Error("Expected an SVG coordinate pair");return{x:u,y:i}}let r=n(),s=[r];function c(u){s.push(s.at(-1),u,u)}for(;o<e.length-1;){let u=e[o++];if(u==="C")s.push(n(),n(),n());else if(u==="L")c(n());else throw new Error(`Unsupported SVG path command: ${u}`)}let a=s.at(-1);return(a.x!==r.x||a.y!==r.y)&&c(r),s}function Le(t){let e=Number(t.toFixed(12));return e===0?0:e}j();V();var Tt=Array.from({length:q},(t,e)=>e/q*J);function Yt(t,e){let o=Vn(e/J)*t.length,n=Math.floor(o),r=t[n%t.length],s=t[(n+1)%t.length];return O(r,s,o-n)}function Ro(t,e,o){return t===e||o===0?t:o===1?e:e.map((n,r)=>O(t[r],n,o))}var Vi=740,Ki=10,sr=20.2,ji=Le(sr/100);function ar(t,e,o){return t<=0||Math.abs(e)>=o?1/0:t-Math.sqrt(o**2-e**2)}function ir(t,e){let o=or(t),n=(o.length-1)/3,r=Math.max(Ki,Math.ceil(Vi/n)),s=Ne(o,r),c=[],a=[];for(let u of Tt){let i=Math.cos(u),l=Math.sin(u),f=0,d=1/0;for(let p=0;p<s.length;p++){let{x:h,y:m}=s[p],g=s[(p+1)%s.length],A=h*i+m*l,E=h*l-m*i,T=g.x*l-g.y*i;if(E*T<=0&&E!==T){let C=E/(E-T);f=Math.max(f,A+C*((g.x-h)*i+(g.y-m)*l))}d=Math.min(d,ar(A,E,sr))}c.push(e?1:Le(f/100)),a.push(Le(d/100))}return{radii:c,safeRadii:a}}function rr(t){return t.length===Tt.length?[...t]:Tt.map(e=>Yt(t,e))}function cr(t,e){let o=rr(t);if(!o.some(s=>s>0))throw new RangeError("Shape must have a positive radius after resampling");if(e!==void 0)return{radii:o,safeRadii:rr(e)};let n=o.map((s,c)=>({x:s*Math.cos(Tt[c]),y:s*Math.sin(Tt[c])})),r=Tt.map((s,c)=>{let a=Math.cos(s),u=Math.sin(s),i=o[c];for(let l of n){let f=l.x*a+l.y*u,d=l.x*u-l.y*a;i=Math.min(i,ar(f,d,ji))}return Math.max(0,i)});return{radii:o,safeRadii:r}}j();V();var lr=new WeakMap,Oe=new WeakMap;function fr(t){return Oe.get(t)??t.radii}function ur(t,e){if(!Array.isArray(e))throw new TypeError("Expected an array for "+t);if(e.length===0)throw new RangeError(`${t} must contain at least one radius`);for(let o of e)if(!Number.isFinite(o)||o<0)throw new RangeError(`${t} must contain finite, nonnegative radii`)}function dr(t){let e=lr.get(t);if(e)return e;let{radii:o,safeRadii:n,zoom:r,shiftY:s,faceY:c=0,travel:a=Ce}=t;if(ur("radii",o),n!==void 0&&ur("safeRadii",n),!Array.isArray(a)||a.length!==2)throw new TypeError("Expected a travel pair");if(![r,s,c,a[0],a[1]].every(Number.isFinite))throw new RangeError("Shape zoom, shiftY, faceY and travel must be finite");if(r<=0)throw new RangeError("Shape must have positive zoom");let u={...cr(o,n),zoom:r,shiftY:s,faceY:c,travel:a},i=o.length===u.radii.length&&Object.isFrozen(o)?o:Object.freeze([...u.radii]);return Oe.set(u,i),lr.set(t,u),u}function pr(t,e,o){return t===e||o===0?(Oe.has(t)||Oe.set(t,Object.freeze([...t.radii])),t):o===1?e:{radii:Ro(t.radii,e.radii,o),safeRadii:Ro(t.safeRadii,e.safeRadii,o),faceY:O(t.faceY,e.faceY,o),travel:[O(t.travel[0],e.travel[0],o),O(t.travel[1],e.travel[1],o)],zoom:O(t.zoom,e.zoom,o),shiftY:O(t.shiftY,e.shiftY,o)}}var Lo="#000000",Pe="#ffffff",$i=[{id:"ink",light:Lo,dark:Pe},{id:"brown",light:"#a16c39",dark:"#a36e3a"},{id:"red",light:"#fb2c3f",dark:"#fe3342"},{id:"orange",light:"#fe6a10",dark:"#fd690d"},{id:"amber",light:"#f69312",dark:"#f79411"},{id:"green",light:"#13c16f",dark:"#13c16f"},{id:"turquoise",light:"#15b8a3",dark:"#15baa6"},{id:"blue",light:"#1e86fc",dark:"#1f87fc"},{id:"purple",light:"#905afa",dark:"#935efd"},{id:"pink",light:"#f93498",dark:"#fd369b"},{id:"gray",light:"#959595",dark:"#777777"}],Kt=$i,De="ink",Zi=Symbol("color"),Qi=["body","eyes"],Ji=bt(Kt.map(({id:t,light:e,dark:o})=>({id:t,light:hr(e),dark:hr(o)})));function Vt(t){let e=Number.parseInt(t.slice(1),16);return[(e>>16)/255,(e>>8&255)/255,(e&255)/255]}function mr(t,e){return Object.freeze({body:Object.freeze(t),eyes:Object.freeze(e)})}function hr(t){return mr(Vt(t),Vt(t===Pe?Lo:Pe))}function No(t){return typeof t=="string"&&/^#[\da-f]{6}$/i.test(t)}function tc(t){let e=n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4,o=.2126*e(t[0])+.7152*e(t[1])+.0722*e(t[2]);return Vt((o+.05)**2>.05*1.05?Lo:Pe)}function ec({body:t,eyes:e}){if(!No(t)||e!==void 0&&!No(e))throw new TypeError("Expected a six-digit hex color");let o=Vt(t);return mr(o,e===void 0?tc(o):Vt(e))}function Oo(t,e){return typeof t=="string"?No(t)?ec({body:t}):Ji(t)?.[e]:t?.[Zi]?.[e]}function Er(t,e){return t===e||Qi.every(o=>t[o].every((n,r)=>n===e[o][r]))}var gr={circle:`M 100 0
    C 100 4.363 99.714 8.727 99.145 13.053
    C 98.575 17.379 97.722 21.667 96.593 25.882
    C 95.463 30.097 94.058 34.237 92.388 38.268
    C 90.718 42.3 88.784 46.221 86.603 50
    C 84.421 53.779 81.992 57.415 79.335 60.876
    C 76.679 64.338 73.796 67.625 70.711 70.711
    C 67.625 73.796 64.338 76.679 60.876 79.335
    C 57.415 81.992 53.779 84.421 50 86.603
    C 46.221 88.784 42.3 90.718 38.268 92.388
    C 34.237 94.058 30.097 95.463 25.882 96.593
    C 21.667 97.722 17.379 98.575 13.053 99.145
    C 8.727 99.714 4.363 100 0 100
    C -4.363 100 -8.727 99.714 -13.053 99.145
    C -17.379 98.575 -21.667 97.722 -25.882 96.593
    C -30.097 95.463 -34.237 94.058 -38.268 92.388
    C -42.3 90.718 -46.221 88.784 -50 86.603
    C -53.779 84.421 -57.415 81.992 -60.876 79.335
    C -64.338 76.679 -67.625 73.796 -70.711 70.711
    C -73.796 67.625 -76.679 64.338 -79.335 60.876
    C -81.992 57.415 -84.421 53.779 -86.603 50
    C -88.784 46.221 -90.718 42.3 -92.388 38.268
    C -94.058 34.237 -95.463 30.097 -96.593 25.882
    C -97.722 21.667 -98.575 17.379 -99.145 13.053
    C -99.714 8.727 -100 4.363 -100 0
    C -100 -4.363 -99.714 -8.727 -99.145 -13.053
    C -98.575 -17.379 -97.722 -21.667 -96.593 -25.882
    C -95.463 -30.097 -94.058 -34.237 -92.388 -38.268
    C -90.718 -42.3 -88.784 -46.221 -86.603 -50
    C -84.421 -53.779 -81.992 -57.415 -79.335 -60.876
    C -76.679 -64.338 -73.796 -67.625 -70.711 -70.711
    C -67.625 -73.796 -64.338 -76.679 -60.876 -79.335
    C -57.415 -81.992 -53.779 -84.421 -50 -86.603
    C -46.221 -88.784 -42.3 -90.718 -38.268 -92.388
    C -34.237 -94.058 -30.097 -95.463 -25.882 -96.593
    C -21.667 -97.722 -17.379 -98.575 -13.053 -99.145
    C -8.727 -99.714 -4.363 -100 0 -100
    C 4.363 -100 8.727 -99.714 13.053 -99.145
    C 17.379 -98.575 21.667 -97.722 25.882 -96.593
    C 30.097 -95.463 34.237 -94.058 38.268 -92.388
    C 42.3 -90.718 46.221 -88.784 50 -86.603
    C 53.779 -84.421 57.415 -81.992 60.876 -79.335
    C 64.338 -76.679 67.625 -73.796 70.711 -70.711
    C 73.796 -67.625 76.679 -64.338 79.335 -60.876
    C 81.992 -57.415 84.421 -53.779 86.603 -50
    C 88.784 -46.221 90.718 -42.3 92.388 -38.268
    C 94.058 -34.237 95.463 -30.097 96.593 -25.882
    C 97.722 -21.667 98.575 -17.379 99.145 -13.053
    C 99.714 -8.727 100 -4.363 100 0
    Z`,triangle:`M -23.242 -100.086
    C -7.438 -113.562 7.438 -113.562 23.242 -100.086
    C 39.046 -86.61 55.778 -59.657 71.632 -32.197
    C 87.486 -4.737 102.462 23.23 106.231 43.655
    C 109.999 64.08 102.562 76.962 82.989 83.911
    C 63.416 90.859 31.708 91.873 0 91.873
    C -31.708 91.873 -63.416 90.859 -82.989 83.911
    C -102.562 76.962 -109.999 64.08 -106.231 43.655
    C -102.462 23.23 -87.486 -4.737 -71.632 -32.197
    C -55.778 -59.657 -39.046 -86.61 -23.242 -100.086
    Z`,diamond:`M -17.723 -104.748
    C -4.661 -112.82 4.661 -112.82 17.723 -104.748
    C 30.784 -96.676 47.587 -80.533 64.06 -64.06
    C 80.533 -47.587 96.676 -30.784 104.748 -17.723
    C 112.82 -4.661 112.82 4.661 104.748 17.723
    C 96.676 30.784 80.533 47.587 64.06 64.06
    C 47.587 80.533 30.784 96.676 17.723 104.748
    C 4.661 112.82 -4.661 112.82 -17.723 104.748
    C -30.784 96.676 -47.587 80.533 -64.06 64.06
    C -80.533 47.587 -96.676 30.784 -104.748 17.723
    C -112.82 4.661 -112.82 -4.661 -104.748 -17.723
    C -96.676 -30.784 -80.533 -47.587 -64.06 -64.06
    C -47.587 -80.533 -30.784 -96.676 -17.723 -104.748
    Z`,squircle:`M 91.74 0
    C 91.74 5.348 91.747 10.696 91.713 16.045
    C 91.68 21.393 91.604 26.742 91.347 32.084
    C 91.09 37.426 90.651 42.762 89.793 48.044
    C 88.935 53.327 87.658 58.556 85.566 63.483
    C 83.474 68.41 80.567 73.036 76.801 76.801
    C 73.036 80.567 68.41 83.474 63.483 85.566
    C 58.556 87.658 53.327 88.935 48.044 89.793
    C 42.762 90.651 37.426 91.09 32.084 91.347
    C 26.742 91.604 21.393 91.68 16.045 91.713
    C 10.696 91.747 5.348 91.74 0 91.74
    C -5.348 91.74 -10.696 91.747 -16.045 91.713
    C -21.393 91.68 -26.742 91.604 -32.084 91.347
    C -37.426 91.09 -42.762 90.651 -48.044 89.793
    C -53.327 88.935 -58.556 87.658 -63.483 85.566
    C -68.41 83.474 -73.036 80.567 -76.801 76.801
    C -80.567 73.036 -83.474 68.41 -85.566 63.483
    C -87.658 58.556 -88.935 53.327 -89.793 48.044
    C -90.651 42.762 -91.09 37.426 -91.347 32.084
    C -91.604 26.742 -91.68 21.393 -91.713 16.045
    C -91.747 10.696 -91.74 5.348 -91.74 0
    C -91.74 -5.348 -91.747 -10.696 -91.713 -16.045
    C -91.68 -21.393 -91.604 -26.742 -91.347 -32.084
    C -91.09 -37.426 -90.651 -42.762 -89.793 -48.044
    C -88.935 -53.327 -87.658 -58.556 -85.566 -63.483
    C -83.474 -68.41 -80.567 -73.036 -76.801 -76.801
    C -73.036 -80.567 -68.41 -83.474 -63.483 -85.566
    C -58.556 -87.658 -53.327 -88.935 -48.044 -89.793
    C -42.762 -90.651 -37.426 -91.09 -32.084 -91.347
    C -26.742 -91.604 -21.393 -91.68 -16.045 -91.713
    C -10.696 -91.747 -5.348 -91.74 0 -91.74
    C 5.348 -91.74 10.696 -91.747 16.045 -91.713
    C 21.393 -91.68 26.742 -91.604 32.084 -91.347
    C 37.426 -91.09 42.762 -90.651 48.044 -89.793
    C 53.327 -88.935 58.556 -87.658 63.483 -85.566
    C 68.41 -83.474 73.036 -80.567 76.801 -76.801
    C 80.567 -73.036 83.474 -68.41 85.566 -63.483
    C 87.658 -58.556 88.935 -53.327 89.793 -48.044
    C 90.651 -42.762 91.09 -37.426 91.347 -32.084
    C 91.604 -26.742 91.68 -21.393 91.713 -16.045
    C 91.747 -10.696 91.74 -5.348 91.74 0
    Z`,capsule:`M 0 -73.544
    C 8.803 -73.544 17.606 -73.519 26.417 -73.396
    C 35.229 -73.274 44.049 -73.054 52.767 -71.826
    C 61.485 -70.598 70.101 -68.363 78.015 -64.561
    C 85.928 -60.759 93.137 -55.39 98.907 -48.776
    C 104.677 -42.161 109.008 -34.302 111.778 -25.965
    C 114.547 -17.628 115.757 -8.814 115.757 0
    C 115.757 8.814 114.547 17.628 111.778 25.965
    C 109.008 34.302 104.677 42.161 98.907 48.776
    C 93.137 55.39 85.928 60.759 78.015 64.561
    C 70.101 68.363 61.485 70.598 52.767 71.826
    C 44.049 73.054 35.229 73.274 26.417 73.396
    C 17.606 73.519 8.803 73.544 0 73.544
    C -8.803 73.544 -17.606 73.519 -26.417 73.396
    C -35.229 73.274 -44.049 73.054 -52.767 71.826
    C -61.485 70.598 -70.101 68.363 -78.015 64.561
    C -85.928 60.759 -93.137 55.39 -98.907 48.776
    C -104.677 42.161 -109.008 34.302 -111.778 25.965
    C -114.547 17.628 -115.757 8.814 -115.757 0
    C -115.757 -8.814 -114.547 -17.628 -111.778 -25.965
    C -109.008 -34.302 -104.677 -42.161 -98.907 -48.776
    C -93.137 -55.39 -85.928 -60.759 -78.015 -64.561
    C -70.101 -68.363 -61.485 -70.598 -52.767 -71.826
    C -44.049 -73.054 -35.229 -73.274 -26.417 -73.396
    C -17.606 -73.519 -8.803 -73.544 0 -73.544
    Z`,hexagon:`M 39.932 -93.746
    C 49.918 -92.231 54.915 -89.345 61.22 -81.455
    C 67.524 -73.565 75.136 -60.67 82.623 -47.702
    C 90.109 -34.735 97.471 -21.695 101.152 -12.29
    C 104.833 -2.885 104.833 2.885 101.152 12.29
    C 97.471 21.695 90.109 34.735 82.623 47.702
    C 75.136 60.67 67.524 73.565 61.22 81.455
    C 54.915 89.345 49.918 92.231 39.932 93.746
    C 29.947 95.26 14.973 95.405 0 95.405
    C -14.973 95.405 -29.947 95.26 -39.932 93.746
    C -49.918 92.231 -54.915 89.345 -61.22 81.455
    C -67.524 73.565 -75.136 60.67 -82.623 47.702
    C -90.109 34.735 -97.471 21.695 -101.152 12.29
    C -104.833 2.885 -104.833 -2.885 -101.152 -12.29
    C -97.471 -21.695 -90.109 -34.735 -82.623 -47.702
    C -75.136 -60.67 -67.524 -73.565 -61.22 -81.455
    C -54.915 -89.345 -49.918 -92.231 -39.932 -93.746
    C -29.947 -95.26 -14.973 -95.405 0 -95.405
    C 14.973 -95.405 29.947 -95.26 39.932 -93.746
    Z`,pebble:`M 103.663 -0.968
    C 103.145 2.404 102.429 5.724 101.572 8.976
    C 100.716 12.227 99.687 15.408 98.541 18.512
    C 97.394 21.615 96.103 24.637 94.712 27.578
    C 93.321 30.519 91.81 33.373 90.213 36.147
    C 88.615 38.92 86.917 41.608 85.14 44.215
    C 83.363 46.821 81.5 49.345 79.561 51.786
    C 77.622 54.228 75.607 56.589 73.514 58.864
    C 71.422 61.14 69.258 63.335 67.015 65.438
    C 64.772 67.541 62.458 69.561 60.065 71.48
    C 57.672 73.398 55.208 75.227 52.666 76.942
    C 50.124 78.657 47.513 80.272 44.828 81.761
    C 42.143 83.25 39.391 84.625 36.575 85.864
    C 33.759 87.102 30.883 88.214 27.954 89.178
    C 25.025 90.143 22.046 90.968 19.029 91.641
    C 16.012 92.314 12.959 92.837 9.883 93.206
    C 6.808 93.576 3.711 93.789 0.608 93.851
    C -2.495 93.913 -5.604 93.817 -8.704 93.575
    C -11.804 93.334 -14.894 92.937 -17.964 92.402
    C -21.034 91.866 -24.081 91.182 -27.098 90.367
    C -30.115 89.552 -33.098 88.596 -36.044 87.517
    C -38.989 86.438 -41.893 85.226 -44.753 83.896
    C -47.613 82.566 -50.425 81.111 -53.186 79.54
    C -55.947 77.969 -58.656 76.279 -61.304 74.472
    C -63.953 72.665 -66.543 70.742 -69.061 68.7
    C -71.579 66.658 -74.031 64.503 -76.393 62.224
    C -78.755 59.946 -81.04 57.554 -83.213 55.039
    C -85.386 52.523 -87.466 49.896 -89.409 47.147
    C -91.352 44.398 -93.18 41.54 -94.844 38.569
    C -96.508 35.599 -98.032 32.526 -99.365 29.358
    C -100.697 26.189 -101.863 22.933 -102.812 19.603
    C -103.761 16.273 -104.518 12.876 -105.038 9.437
    C -105.558 5.997 -105.863 2.518 -105.921 -0.968
    C -105.978 -4.455 -105.804 -7.947 -105.382 -11.408
    C -104.959 -14.868 -104.296 -18.297 -103.395 -21.656
    C -102.495 -25.015 -101.355 -28.303 -100 -31.488
    C -98.645 -34.672 -97.063 -37.748 -95.296 -40.693
    C -93.529 -43.638 -91.557 -46.443 -89.438 -49.099
    C -87.319 -51.755 -85.026 -54.248 -82.626 -56.584
    C -80.226 -58.92 -77.688 -61.079 -75.082 -63.086
    C -72.476 -65.093 -69.771 -66.92 -67.032 -68.608
    C -64.293 -70.296 -61.49 -71.814 -58.681 -73.213
    C -55.873 -74.612 -53.031 -75.858 -50.201 -77.009
    C -47.37 -78.16 -44.53 -79.184 -41.707 -80.135
    C -38.885 -81.086 -36.065 -81.937 -33.26 -82.734
    C -30.456 -83.532 -27.658 -84.256 -24.864 -84.938
    C -22.07 -85.62 -19.277 -86.25 -16.473 -86.84
    C -13.669 -87.43 -10.853 -87.98 -8.011 -88.482
    C -5.169 -88.984 -2.3 -89.449 0.608 -89.847
    C 3.517 -90.245 6.466 -90.599 9.461 -90.858
    C 12.457 -91.118 15.503 -91.316 18.593 -91.387
    C 21.684 -91.458 24.826 -91.443 28 -91.268
    C 31.174 -91.092 34.392 -90.801 37.618 -90.319
    C 40.845 -89.838 44.097 -89.21 47.325 -88.369
    C 50.553 -87.528 53.777 -86.514 56.939 -85.274
    C 60.102 -84.034 63.223 -82.602 66.241 -80.942
    C 69.259 -79.283 72.194 -77.422 74.985 -75.345
    C 77.776 -73.269 80.44 -70.993 82.925 -68.524
    C 85.41 -66.056 87.727 -63.403 89.838 -60.59
    C 91.948 -57.776 93.855 -54.804 95.539 -51.71
    C 97.223 -48.616 98.677 -45.397 99.903 -42.098
    C 101.128 -38.798 102.109 -35.413 102.866 -31.988
    C 103.623 -28.563 104.132 -25.093 104.432 -21.62
    C 104.731 -18.148 104.791 -14.668 104.662 -11.217
    C 104.532 -7.766 104.18 -4.341 103.663 -0.968
    Z`,cloud:`M 103.788 -7.624
    C 105.246 -4.278 106.38 -0.787 107.157 2.779
    C 107.933 6.346 108.362 9.99 108.427 13.64
    C 108.492 17.289 108.2 20.946 107.551 24.538
    C 106.902 28.13 105.9 31.658 104.562 35.055
    C 103.225 38.451 101.552 41.715 99.576 44.785
    C 97.601 47.854 95.322 50.728 92.785 53.353
    C 90.249 55.978 87.45 58.35 84.45 60.429
    C 81.45 62.508 78.24 64.288 74.892 65.741
    C 71.543 67.194 68.046 68.312 64.478 69.083
    C 60.91 69.854 56.47 69.082 53.61 70.324
    C 50.75 71.566 49.191 74.892 46.731 76.948
    C 44.272 79.004 41.658 80.909 38.903 82.612
    C 36.149 84.314 33.26 85.826 30.266 87.119
    C 27.273 88.412 24.177 89.491 21.012 90.336
    C 17.848 91.182 14.616 91.797 11.355 92.17
    C 8.095 92.543 4.805 92.676 1.527 92.567
    C -1.752 92.458 -5.02 92.105 -8.238 91.519
    C -11.456 90.932 -14.624 90.108 -17.706 89.064
    C -20.788 88.02 -23.782 86.75 -26.656 85.283
    C -29.531 83.815 -32.262 82.085 -34.891 80.295
    C -37.52 78.505 -39.435 75.48 -42.408 74.572
    C -45.381 73.664 -49.7 74.859 -53.346 74.498
    C -56.992 74.137 -60.625 73.449 -64.166 72.422
    C -67.708 71.396 -71.17 70.047 -74.479 68.381
    C -77.788 66.715 -80.953 64.744 -83.909 62.491
    C -86.865 60.238 -89.619 57.71 -92.114 54.944
    C -94.608 52.179 -96.85 49.18 -98.793 45.998
    C -100.736 42.816 -102.384 39.451 -103.706 35.965
    C -105.028 32.478 -106.023 28.867 -106.678 25.199
    C -107.333 21.531 -107.641 17.803 -107.608 14.084
    C -107.575 10.365 -107.19 6.652 -106.474 3.013
    C -105.759 -0.626 -104.699 -4.193 -103.334 -7.624
    C -101.969 -11.056 -100.28 -14.352 -98.322 -17.459
    C -96.365 -20.565 -94.116 -23.479 -91.647 -26.158
    C -89.178 -28.836 -85.736 -31.054 -83.582 -33.442
    C -81.427 -35.829 -79.572 -38.142 -78.655 -40.837
    C -77.739 -43.531 -78.414 -47.012 -77.886 -50.071
    C -77.359 -53.131 -76.568 -56.159 -75.511 -59.099
    C -74.453 -62.039 -73.138 -64.896 -71.576 -67.618
    C -70.015 -70.34 -68.212 -72.931 -66.192 -75.343
    C -64.172 -77.755 -61.938 -79.992 -59.524 -82.014
    C -57.109 -84.036 -54.515 -85.844 -51.784 -87.41
    C -49.054 -88.975 -46.186 -90.296 -43.229 -91.357
    C -40.273 -92.417 -37.226 -93.211 -34.142 -93.735
    C -31.058 -94.26 -27.933 -94.507 -24.823 -94.487
    C -21.713 -94.467 -18.613 -94.168 -15.578 -93.615
    C -12.543 -93.063 -9.568 -92.239 -6.704 -91.186
    C -3.839 -90.133 -1.082 -88.828 1.527 -87.327
    C 4.135 -85.825 6.538 -83.531 8.874 -82.22
    C 11.209 -80.91 13.371 -79.459 15.817 -79.468
    C 18.263 -79.478 21.274 -81.504 24.133 -82.146
    C 26.991 -82.789 29.924 -83.187 32.876 -83.309
    C 35.828 -83.43 38.805 -83.292 41.749 -82.876
    C 44.693 -82.46 47.611 -81.78 50.443 -80.833
    C 53.276 -79.887 56.03 -78.682 58.651 -77.231
    C 61.272 -75.78 63.765 -74.088 66.082 -72.18
    C 68.399 -70.271 70.542 -68.149 72.473 -65.848
    C 74.403 -63.547 76.121 -61.068 77.599 -58.454
    C 79.076 -55.84 80.31 -53.09 81.284 -50.255
    C 82.257 -47.42 82.966 -44.497 83.406 -41.54
    C 83.846 -38.583 82.616 -35.167 83.905 -32.614
    C 85.194 -30.061 88.913 -28.062 91.346 -25.491
    C 93.779 -22.919 96.365 -20.168 98.449 -17.17
    C 100.534 -14.173 102.33 -10.971 103.788 -7.624
    Z`,droplet:`M 0 -118.65
    C 5.408 -118.65 10.817 -115.405 15.405 -111.625
    C 19.993 -107.846 23.762 -103.532 27.473 -99.1
    C 31.185 -94.668 34.84 -90.117 38.478 -85.571
    C 42.116 -81.025 45.736 -76.484 49.335 -71.921
    C 52.934 -67.357 56.511 -62.772 59.99 -58.114
    C 63.469 -53.455 66.85 -48.724 70.059 -43.877
    C 73.269 -39.029 76.307 -34.066 79.049 -28.942
    C 81.791 -23.817 84.237 -18.531 86.225 -13.069
    C 88.213 -7.607 89.743 -1.969 90.625 3.767
    C 91.507 9.503 91.741 15.337 91.461 21.143
    C 91.18 26.948 90.385 32.726 89.067 38.383
    C 87.749 44.041 85.909 49.58 83.548 54.888
    C 81.186 60.196 78.305 65.273 74.948 70.014
    C 71.591 74.755 67.759 79.159 63.527 83.139
    C 59.295 87.118 54.663 90.672 49.729 93.738
    C 44.795 96.804 39.558 99.382 34.125 101.439
    C 28.692 103.497 23.062 105.034 17.342 106.051
    C 11.622 107.067 5.811 107.562 0 107.562
    C -5.811 107.562 -11.622 107.067 -17.342 106.051
    C -23.062 105.034 -28.692 103.497 -34.125 101.439
    C -39.558 99.382 -44.795 96.804 -49.729 93.738
    C -54.663 90.672 -59.295 87.118 -63.527 83.139
    C -67.759 79.159 -71.591 74.755 -74.948 70.014
    C -78.305 65.273 -81.186 60.196 -83.548 54.888
    C -85.909 49.58 -87.749 44.041 -89.067 38.383
    C -90.385 32.726 -91.18 26.948 -91.461 21.143
    C -91.741 15.337 -91.507 9.503 -90.625 3.767
    C -89.743 -1.969 -88.213 -7.607 -86.225 -13.069
    C -84.237 -18.531 -81.791 -23.817 -79.049 -28.942
    C -76.307 -34.066 -73.269 -39.029 -70.059 -43.877
    C -66.85 -48.724 -63.469 -53.455 -59.99 -58.114
    C -56.511 -62.772 -52.934 -67.357 -49.335 -71.921
    C -45.736 -76.484 -42.116 -81.025 -38.478 -85.571
    C -34.84 -90.117 -31.185 -94.668 -27.473 -99.1
    C -23.762 -103.532 -19.993 -107.846 -15.405 -111.625
    C -10.817 -115.405 -5.408 -118.65 0 -118.65
    Z`,ghost:`M 0 -101.99
    C 4.687 -101.99 9.374 -101.656 14.007 -100.959
    C 18.64 -100.262 23.22 -99.203 27.68 -97.766
    C 32.139 -96.329 36.478 -94.516 40.624 -92.336
    C 44.771 -90.156 48.725 -87.611 52.424 -84.736
    C 56.123 -81.862 59.566 -78.658 62.707 -75.183
    C 65.847 -71.707 68.686 -67.959 71.198 -64.003
    C 73.71 -60.048 75.895 -55.886 77.743 -51.581
    C 79.591 -47.276 81.102 -42.828 82.301 -38.295
    C 83.501 -33.763 84.39 -29.146 84.917 -24.492
    C 85.445 -19.839 85.611 -15.15 85.753 -10.461
    C 85.894 -5.772 86.011 -1.084 86.337 3.592
    C 86.662 8.268 87.197 12.932 87.886 17.571
    C 88.576 22.209 89.422 26.823 90.366 31.416
    C 91.311 36.01 92.354 40.584 93.285 45.179
    C 94.215 49.773 95.033 54.389 95.388 59.066
    C 95.743 63.744 95.636 68.482 94.408 72.962
    C 93.181 77.442 90.834 81.663 87.585 84.954
    C 84.336 88.245 80.187 90.605 75.699 91.943
    C 71.211 93.28 66.385 93.595 61.889 92.665
    C 57.392 91.735 53.226 89.56 49.215 86.946
    C 45.204 84.333 41.349 81.279 37.024 80.364
    C 32.698 79.448 27.902 80.671 23.94 83.082
    C 19.977 85.493 16.848 89.093 12.997 91.732
    C 9.146 94.372 4.573 96.051 0 96.051
    C -4.573 96.051 -9.146 94.372 -12.997 91.732
    C -16.848 89.093 -19.977 85.493 -23.94 83.082
    C -27.902 80.671 -32.698 79.448 -37.024 80.364
    C -41.349 81.279 -45.204 84.333 -49.215 86.946
    C -53.226 89.56 -57.392 91.735 -61.889 92.665
    C -66.385 93.595 -71.211 93.28 -75.699 91.943
    C -80.187 90.605 -84.336 88.245 -87.585 84.954
    C -90.834 81.663 -93.181 77.442 -94.408 72.962
    C -95.636 68.482 -95.743 63.744 -95.388 59.066
    C -95.033 54.389 -94.215 49.773 -93.285 45.179
    C -92.354 40.584 -91.311 36.01 -90.366 31.416
    C -89.422 26.823 -88.576 22.209 -87.886 17.571
    C -87.197 12.932 -86.662 8.268 -86.337 3.592
    C -86.011 -1.084 -85.894 -5.772 -85.753 -10.461
    C -85.611 -15.15 -85.445 -19.839 -84.917 -24.492
    C -84.39 -29.146 -83.501 -33.763 -82.301 -38.295
    C -81.102 -42.828 -79.591 -47.276 -77.743 -51.581
    C -75.895 -55.886 -73.71 -60.048 -71.198 -64.003
    C -68.686 -67.959 -65.847 -71.707 -62.707 -75.183
    C -59.566 -78.658 -56.123 -81.862 -52.424 -84.736
    C -48.725 -87.611 -44.771 -90.156 -40.624 -92.336
    C -36.478 -94.516 -32.139 -96.329 -27.68 -97.766
    C -23.22 -99.203 -18.64 -100.262 -14.007 -100.959
    C -9.374 -101.656 -4.687 -101.99 0 -101.99
    Z`,spark:`M 0 -121.5
    C 27.111 -121.5 30.124 -82.339 56.231 -56.231
    C 82.339 -30.124 121.5 -27.111 121.5 0
    C 121.5 27.111 82.339 30.124 56.231 56.231
    C 30.124 82.339 27.111 121.5 0 121.5
    C -27.111 121.5 -30.124 82.339 -56.231 56.231
    C -82.339 30.124 -121.5 27.111 -121.5 0
    C -121.5 -27.111 -82.339 -30.124 -56.231 -56.231
    C -30.124 -82.339 -27.111 -121.5 0 -121.5
    Z`,pentagon:`M 97.493 3.787
    C 96.447 6.977 95.458 10.067 94.47 13.091
    C 93.481 16.116 92.528 19.077 91.574 22.002
    C 90.621 24.928 89.684 27.821 88.746 30.708
    C 87.807 33.595 86.87 36.475 85.928 39.38
    C 84.987 42.284 84.03 45.207 83.067 48.187
    C 82.103 51.167 81.108 54.19 80.102 57.31
    C 79.097 60.429 78.043 63.62 76.969 66.954
    C 75.895 70.288 75.055 74.027 73.573 77.36
    C 72.092 80.694 70.481 84.126 68.152 86.83
    C 65.823 89.534 63.008 91.74 59.849 93.357
    C 56.689 94.974 53.086 95.817 49.478 96.354
    C 45.87 96.891 41.955 96.494 38.406 96.508
    C 34.858 96.523 31.443 96.517 28.127 96.508
    C 24.811 96.5 21.599 96.514 18.443 96.508
    C 15.288 96.503 12.196 96.511 9.132 96.508
    C 6.068 96.506 3.034 96.508 0 96.508
    C -3.034 96.508 -6.068 96.506 -9.132 96.508
    C -12.196 96.511 -15.288 96.503 -18.443 96.508
    C -21.599 96.514 -24.811 96.5 -28.127 96.508
    C -31.443 96.517 -34.858 96.523 -38.406 96.508
    C -41.955 96.494 -45.87 96.891 -49.478 96.354
    C -53.086 95.817 -56.689 94.974 -59.849 93.357
    C -63.008 91.74 -65.823 89.534 -68.152 86.83
    C -70.481 84.126 -72.092 80.694 -73.573 77.36
    C -75.055 74.027 -75.895 70.288 -76.969 66.954
    C -78.043 63.62 -79.097 60.429 -80.102 57.31
    C -81.108 54.19 -82.103 51.167 -83.067 48.187
    C -84.03 45.207 -84.987 42.284 -85.928 39.38
    C -86.87 36.475 -87.807 33.595 -88.746 30.708
    C -89.684 27.821 -90.621 24.928 -91.574 22.002
    C -92.528 19.077 -93.481 16.116 -94.47 13.091
    C -95.458 10.067 -96.447 6.977 -97.493 3.787
    C -98.539 0.597 -99.668 -2.702 -100.716 -6.133
    C -101.764 -9.564 -103.318 -13.235 -103.735 -16.847
    C -104.152 -20.459 -104.073 -24.094 -103.242 -27.531
    C -102.411 -30.969 -100.926 -34.228 -98.842 -37.154
    C -96.757 -40.081 -93.673 -42.458 -90.884 -44.792
    C -88.096 -47.125 -84.972 -49.1 -82.174 -51.12
    C -79.376 -53.14 -76.702 -55.104 -74.075 -57.004
    C -71.447 -58.905 -68.9 -60.769 -66.381 -62.594
    C -63.862 -64.42 -61.388 -66.224 -58.924 -68.012
    C -56.46 -69.801 -54.011 -71.58 -51.553 -73.367
    C -49.095 -75.155 -46.625 -76.944 -44.125 -78.764
    C -41.625 -80.585 -39.085 -82.418 -36.491 -84.311
    C -33.897 -86.203 -31.235 -88.117 -28.488 -90.125
    C -25.741 -92.133 -22.924 -94.335 -19.919 -96.351
    C -16.913 -98.367 -13.809 -100.865 -10.437 -102.186
    C -7.066 -103.506 -3.534 -104.213 0 -104.213
    C 3.534 -104.213 7.066 -103.506 10.437 -102.186
    C 13.809 -100.865 16.913 -98.367 19.919 -96.351
    C 22.924 -94.335 25.741 -92.133 28.488 -90.125
    C 31.235 -88.117 33.897 -86.203 36.491 -84.311
    C 39.085 -82.418 41.625 -80.585 44.125 -78.764
    C 46.625 -76.944 49.095 -75.155 51.553 -73.367
    C 54.011 -71.58 56.46 -69.801 58.924 -68.012
    C 61.388 -66.224 63.862 -64.42 66.381 -62.594
    C 68.9 -60.769 71.447 -58.905 74.075 -57.004
    C 76.702 -55.104 79.376 -53.14 82.174 -51.12
    C 84.972 -49.1 88.096 -47.125 90.884 -44.792
    C 93.673 -42.458 96.757 -40.081 98.842 -37.154
    C 100.926 -34.228 102.411 -30.969 103.242 -27.531
    C 104.073 -24.094 104.152 -20.459 103.735 -16.847
    C 103.318 -13.235 101.764 -9.564 100.716 -6.133
    C 99.668 -2.702 98.539 0.597 97.493 3.787
    Z`,octopus:`M 0 -101.822
    C 3.747 -101.822 7.493 -101.605 11.213 -101.163
    C 14.934 -100.722 18.627 -100.055 22.265 -99.161
    C 25.903 -98.267 29.485 -97.145 32.981 -95.797
    C 36.476 -94.45 39.885 -92.878 43.176 -91.09
    C 46.468 -89.302 49.642 -87.297 52.669 -85.09
    C 55.696 -82.884 58.575 -80.475 61.279 -77.882
    C 63.982 -75.29 66.51 -72.514 68.836 -69.578
    C 71.162 -66.642 73.286 -63.546 75.185 -60.317
    C 77.083 -57.089 78.757 -53.727 80.186 -50.266
    C 81.616 -46.804 82.803 -43.241 83.732 -39.613
    C 84.66 -35.984 85.331 -32.29 85.749 -28.568
    C 86.167 -24.846 86.332 -21.095 86.208 -17.35
    C 86.084 -13.605 85.671 -9.866 85.03 -6.185
    C 84.389 -2.504 83.519 1.118 82.706 4.811
    C 81.894 8.504 81.138 12.268 81.544 15.9
    C 81.95 19.532 83.518 23.032 85.732 26.015
    C 87.946 28.997 90.806 31.463 93.636 33.932
    C 96.466 36.401 99.267 38.874 101.723 41.705
    C 104.179 44.536 106.291 47.725 107.343 51.246
    C 108.394 54.766 108.386 58.619 107.526 62.244
    C 106.667 65.87 104.956 69.268 102.524 72.064
    C 100.093 74.86 96.941 77.054 93.453 78.293
    C 89.966 79.531 86.144 79.814 82.475 79.273
    C 78.806 78.732 75.29 77.367 71.948 75.616
    C 68.607 73.866 65.438 71.73 61.888 70.879
    C 58.337 70.028 54.404 70.461 51.594 72.487
    C 48.784 74.513 47.096 78.131 45.343 81.561
    C 43.59 84.99 41.772 88.23 39.296 90.955
    C 36.819 93.679 33.683 95.888 30.136 96.932
    C 26.589 97.975 22.63 97.853 19.205 96.633
    C 15.78 95.413 12.89 93.095 9.778 90.799
    C 6.666 88.503 3.333 86.229 0 86.229
    C -3.333 86.229 -6.666 88.503 -9.778 90.799
    C -12.89 93.095 -15.78 95.413 -19.205 96.633
    C -22.63 97.853 -26.589 97.975 -30.136 96.932
    C -33.683 95.888 -36.819 93.679 -39.296 90.955
    C -41.772 88.23 -43.59 84.99 -45.343 81.561
    C -47.096 78.131 -48.784 74.513 -51.594 72.487
    C -54.404 70.461 -58.337 70.028 -61.888 70.879
    C -65.438 71.73 -68.607 73.866 -71.948 75.616
    C -75.29 77.367 -78.806 78.732 -82.475 79.273
    C -86.144 79.814 -89.966 79.531 -93.453 78.293
    C -96.941 77.054 -100.093 74.86 -102.524 72.064
    C -104.956 69.268 -106.667 65.87 -107.526 62.244
    C -108.386 58.619 -108.394 54.766 -107.343 51.246
    C -106.291 47.725 -104.179 44.536 -101.723 41.705
    C -99.267 38.874 -96.466 36.401 -93.636 33.932
    C -90.806 31.463 -87.946 28.997 -85.732 26.015
    C -83.518 23.032 -81.95 19.532 -81.544 15.9
    C -81.138 12.268 -81.894 8.504 -82.706 4.811
    C -83.519 1.118 -84.389 -2.504 -85.03 -6.185
    C -85.671 -9.866 -86.084 -13.605 -86.208 -17.35
    C -86.332 -21.095 -86.167 -24.846 -85.749 -28.568
    C -85.331 -32.29 -84.66 -35.984 -83.732 -39.613
    C -82.803 -43.241 -81.616 -46.804 -80.186 -50.266
    C -78.757 -53.727 -77.083 -57.089 -75.185 -60.317
    C -73.286 -63.546 -71.162 -66.642 -68.836 -69.578
    C -66.51 -72.514 -63.982 -75.29 -61.279 -77.882
    C -58.575 -80.475 -55.696 -82.884 -52.669 -85.09
    C -49.642 -87.297 -46.468 -89.302 -43.176 -91.09
    C -39.885 -92.878 -36.476 -94.45 -32.981 -95.797
    C -29.485 -97.145 -25.903 -98.267 -22.265 -99.161
    C -18.627 -100.055 -14.934 -100.722 -11.213 -101.163
    C -7.493 -101.605 -3.747 -101.822 0 -101.822
    Z`,flower:`M 0 -110.293
    C 11.009 -110.293 22.018 -104.288 28.19 -96.282
    C 34.362 -88.275 35.696 -78.267 37.594 -71.441
    C 39.492 -64.616 41.953 -60.973 45.296 -58.544
    C 48.64 -56.115 52.865 -54.9 59.942 -55.204
    C 67.02 -55.508 76.951 -57.332 86.473 -53.937
    C 95.995 -50.541 105.108 -41.926 108.51 -31.456
    C 111.912 -20.986 109.603 -8.66 103.895 -0.316
    C 98.188 8.028 89.082 12.39 83.177 16.304
    C 77.272 20.218 74.568 23.685 73.291 27.615
    C 72.014 31.545 72.164 35.939 74.641 42.576
    C 77.117 49.214 81.92 58.095 81.633 68.2
    C 81.346 78.305 75.969 89.634 67.063 96.105
    C 58.156 102.576 45.72 104.189 36.021 101.339
    C 26.322 98.489 19.359 91.177 13.812 86.77
    C 8.265 82.364 4.132 80.864 0 80.864
    C -4.132 80.864 -8.265 82.364 -13.812 86.77
    C -19.359 91.177 -26.322 98.489 -36.021 101.339
    C -45.72 104.189 -58.156 102.576 -67.063 96.105
    C -75.969 89.634 -81.346 78.305 -81.633 68.2
    C -81.92 58.095 -77.117 49.214 -74.641 42.576
    C -72.164 35.939 -72.014 31.545 -73.291 27.615
    C -74.568 23.685 -77.272 20.218 -83.177 16.304
    C -89.082 12.39 -98.188 8.028 -103.895 -0.316
    C -109.603 -8.66 -111.912 -20.986 -108.51 -31.456
    C -105.108 -41.926 -95.995 -50.541 -86.473 -53.937
    C -76.951 -57.332 -67.02 -55.508 -59.942 -55.204
    C -52.865 -54.9 -48.64 -56.115 -45.296 -58.544
    C -41.953 -60.973 -39.492 -64.616 -37.594 -71.441
    C -35.696 -78.267 -34.362 -88.275 -28.19 -96.282
    C -22.018 -104.288 -11.009 -110.293 0 -110.293
    Z`};var Po="circle";function rt(t,e,o=0,n=Ce){let r;function s(){return r||(r=ir(gr[t],t==="circle"),Object.freeze(r.radii),Object.freeze(r.safeRadii)),r}return Object.freeze({id:t,color:e,faceY:o,travel:Object.freeze(n),zoom:1,shiftY:0,get radii(){return s().radii},get safeRadii(){return s().safeRadii}})}var jt=[rt("circle",De),rt("triangle","orange",.09,[.51,.51]),rt("diamond","green",0,[.64,.57]),rt("squircle","purple"),rt("capsule","pink",0,[.74,.52]),rt("hexagon","turquoise"),rt("pebble","brown"),rt("cloud","blue",0,[.67,.61]),rt("droplet","turquoise",.06,[.57,.53]),rt("ghost","purple",-.05,[.67,.64]),rt("spark","red",0,[.45,.41]),rt("pentagon","pink",.04,[.69,.63]),rt("octopus","orange",-.06,[.61,.62]),rt("flower","amber",.01,[.4,.35])],oc=bt(jt);function Ar(t){let e=typeof t=="string"?oc(t):t;if(!e||typeof e!="object")throw new TypeError("Invalid shape");return{shape:dr(e),color:e.color??De}}V();var nc=21,rc=15,sc=.07,Me={yaw:0,pitch:0,mix:0,spin:0,wander:1,blink:1};function br(t,e,o){return o===0?Me:{...Me,yaw:t/o*nc,pitch:e/o*-rc,mix:o,wander:O(1,sc,o)}}function Tr({yaw:t,pitch:e,roll:o},n){return{yaw:O(t,n.yaw,n.mix)-n.spin,pitch:O(e,n.pitch,n.mix),roll:o}}var ac={natural:{time:1,energy:1,soft:[]},focus:{time:.81,energy:.84,soft:["startle","hop"]},curious:{time:1.08,energy:1.11,soft:["hop"]},unsure:{time:1.09,energy:.88,soft:["work","startle","stretch"]},smile:{time:.96,energy:.96,soft:["think","shake","startle","wink","stretch"]},surprise:{time:.9,energy:.9,soft:["idle","think","speak","nod","shake","laugh"]},concern:{time:1.18,energy:.78,soft:["work","startle","laugh"]},firm:{time:.94,energy:.91,soft:[]},drowsy:{time:1.24,energy:.76,soft:["nod","tilt"]}},ic=.68,cc=1.08;function Do(t,e,o,n=!0){let r=_e(t),s=r?.preset??Ie(t),c=ac[s],a=c.soft.some(u=>u===e);return{expression:s,blink:r?.blink,gain:n?(o?1:r?.amplitude??c.energy)*(a?ic:1):1,time:o||!n?1:(r?.durationScale??c.time)*(a?cc:1)}}j();V();var Fo=.36,lc=.09,Cr=1-Fo,uc=.23,fc=.64,Nt={smileBend:.08,smileWidth:.06,round:.14,height:.22,gap:.035},Fe={minWidth:.283,height:.092,widthScale:.98,tiltScale:.22},Mo={scale:.94,bend:.89},xr=at(.417,.108,0,-.08,.019),dc=ct(.404,.1,8,.071,.044),pc=ct(.29,.086,5,.012,.052),hc={x:0,y:0,turn:0,squash:0,scale:1,ground:0},mc=.582,Ec=ct(.433,.106,0,-.097,.018),gc={reach:at(.405,.105,0,-.028,.021),grin:at(.411,.11,0,.083,.007),peek:at(.336,.096,0,-.026,.04)};function vr(t,e,o){let{look:n}=t,{expression:r,gain:s}=e,{progress:c,duration:a,elapsed:u,takeover:i}=o,l=(y,S,w,P)=>vt(c,y,S,w,P),f=(y=0,S=1)=>(1-Math.cos(J*(S*c+y)))/2,d=t.stance??hc,p=t.stance?l(0,uc,fc,1):1,h=i*p,m=1-h;function g({x:y=0,y:S=0,turn:w=0,squash:P=0,scale:F=1,ground:k=d.ground},K=t.stance?i:1){let X=k==="plant";if(X&&c===0)return;let x=X?t.footOffset?.()??0:d.y*m;L.stance={x:y*s+d.x*m,y:S*s+x,turn:w*s+d.turn*m,squash:P*s+d.squash*m,scale:O(1,F,s)*O(d.scale,1,h),ground:X?1:O(d.ground,k,K*p)}}function A(y,S,w=1,P=L.gaze.roll){let{gaze:F}=L;L.gaze={yaw:O(F.yaw,y,w),pitch:O(F.pitch,S,w),roll:O(F.roll,P,w)}}function E(y){let{eyes:S}=L;L.eyes=[y(S[0],0),y(S[1],1)]}function T(y,S=0){E(w=>{if(r==="smile")return{...w,bend:(w.bend??0)*(1+Nt.smileBend*y),width:w.width*(1+Nt.smileWidth*y)};let P=r==="surprise";return{...w,width:w.width*(1+(P?Nt.round:S)*y),height:w.height*(1+(P?Nt.round:Nt.height)*y)}}),L.gap+=Nt.gap*y}function C(y,S,w){if(w==="wink"){if(r==="smile"||r==="drowsy"||r==="unsure"){let P=pc[S];return{...P,dy:(y.dy??0)+(P.dy??0)}}return dc[S]}if(w!=="blink")return gc[w];if(e.blink){let P=e.blink(y,S===0?"left":"right");if(!we(P))throw new RangeError("Invalid blink target");return P}return r==="smile"?{...y,width:y.width*Mo.scale,height:y.height*Mo.scale,bend:(y.bend??0)*Mo.bend}:r==="drowsy"?{...xr,dy:(y.dy??0)+(xr.dy??0)}:at(Math.max(Fe.minWidth,y.width*Fe.widthScale),Fe.height,y.tilt*Fe.tiltScale,0,y.dy)}function N(y,S=-1,w="blink"){y>0&&E((P,F)=>S===-1||F===S?ye(P,C(P,F,w),y):P)}function I(y,S,w=a){let P=u%w,F=y-Fo*S;return t.suppressBlink?.(F-P)?0:vt(P,F,y,y+lc*S,y+Cr*S)*n.blink}let L={gaze:t.gaze,eyes:t.eyes,gap:t.gap,stance:d,look:n,expression:r,get direction(){if(t.direction===void 0)throw new TypeError("Only actions have a direction");return t.direction},level:t.level,input:t.input??0,idleOffset:t.idleOffset??0,gain:s,bump:l,wave:f,move:g,aim:A,changeEyes:E,liftEyes:T,shut:N,blink:I,scheduleBlink(y){gt(y,["at","duration"],"blink");let S=At(y.duration,"blink duration",Number.MIN_VALUE,a),w=At(y.at,"blink peak",S*Fo,a-S*Cr);N(I(w,S))},rest(){L.eyes=Ec,L.gap=mc}};return L}var Ac=.41;function z(t){let{id:e,duration:o,poster:n,loop:r=!0,follow:s=!1,takeover:c=0,adapt:a=!0}=t;function u(l,f){let d=Math.max(0,l),p=(r?d%o:Math.min(d,o))/o,h=Do(f.character,e,r,a),m=vr(f,h,{progress:p,duration:o,elapsed:d,takeover:c});s&&(m.gaze=Tr(m.gaze,f.look)),t.pose(p,m);let{gaze:g,gap:A,eyes:E,stance:T}=m;return{gaze:g,gap:A,eyes:E,stance:T}}function i(l){return o*Do(l,e,r,a).time}return{id:e,duration:o,durationFor:i,follow:s,pose:u,posterFor:l=>n*(l?i(l):o),morph:t.morph,handoffLimit:t.handoffLimit??Ac,allowActions:t.allowActions??!0,direction:t.direction,protectBlink:t.protectBlink}}var bc=Symbol("clip");function ko(t,e){return t?.kind===e?t[bc]:void 0}var ke={yaw:29,pitch:6,roll:2,retainPitch:.53},Ge={x:.069,y:-.017,turn:3.5,squash:-.015},yr=z({id:"glance",duration:.74,morph:.305,poster:.4,loop:!1,takeover:.33,direction:"opposite",pose(t,e){let o=e.direction,n=e.bump(0,.271,.498,.868),r=e.bump(.1,.318,.523,.963)-.073*e.bump(.75,.889,.889,1);e.aim(ke.yaw*o,e.gaze.pitch*ke.retainPitch+ke.pitch,n,ke.roll*o),e.move({x:Ge.x*r*o,y:Ge.y*r,turn:Ge.turn*r*o,squash:Ge.squash*r,ground:0}),e.expression==="curious"&&e.liftEyes(.66*e.bump(.03,.16,.26,.49))}});V();var Tc=.232,Cc=.468,Go=.08,_r={x:.041,y:-.218},xc=.015,Ho={coil:-1.6,flight:4.8,land:-1.9},Ir={rise:9,land:-3.5},$t={coil:.119,push:-.039,stretch:-.034,land:.101,rebound:-.019},wr=z({id:"hop",duration:.86,morph:.21,poster:.47,loop:!1,takeover:.82,pose(t,e){let o=e.bump(0,.141,.146,.305),n=e.bump(.158,.322,.322,.452),r=e.bump(.626,.769,.769,.903),s=e.bump(.811,.909,.909,1),c=Z((t-Tc)/Cc),a=Math.min(c,1-c),u=a<Go?a**2*(2-a/Go)/Go:a,i=4*u*(1-u),l=e.bump(.05,.25,.355,.716),f=e.bump(.514,.621,.63,.767);if(e.aim(e.gaze.yaw,e.gaze.pitch+Ir.rise*l+Ir.land*r),e.move({x:_r.x*i,y:_r.y*i,turn:Ho.coil*o+Ho.flight*i+Ho.land*r,squash:$t.coil*o+$t.push*n+$t.stretch*f+$t.land*r+$t.rebound*s,ground:1-i}),e.expression==="smile"){let d=xc*e.bump(.161,.355,.55,.715);e.changeEyes(p=>({...p,bend:(p.bend??0)+d}))}}});var vc=.157,yc=.205,Uo={x:.012,turn:.93,yaw:4.5},Sr={squash:.019,pitch:1.7},Rr=z({id:"idle",duration:7.6,morph:.3,poster:0,follow:!0,pose(t,e){let o=.62*e.wave(0,2)+.38*e.wave(0,3),n=e.bump(.12,.19,.337,.43)-e.bump(.635,.68,.81,.93);e.move({x:Uo.x*n,turn:Uo.turn*n,squash:-Sr.squash*o,ground:1}),e.aim(e.gaze.yaw+Uo.yaw*n*e.look.wander,e.gaze.pitch+Sr.pitch*o*e.look.wander),e.shut(e.blink(1.86+e.idleOffset,vc)+e.blink(5.93-e.idleOffset,yc))}});V();var Zt={width:.092,height:.017,bend:.048,bounce:.018,gap:.702},Nr={rest:9,lift:5},Lr={first:-3.8,second:3},Or={beat:.075,grin:-.032},Pr=z({id:"laugh",duration:1.05,morph:.24,poster:.23,loop:!1,takeover:.51,protectBlink:{until:.8},pose(t,e){let o=e.bump(0,.169,.636,.991),n=e.bump(.054,.222,.236,.379),r=.67*e.bump(.339,.501,.523,.713),s=n+r,a=(e.expression==="concern"?.36:e.expression==="firm"?.67:.92)*o;e.shut(a,-1,"grin"),e.changeEyes(u=>({...u,width:u.width+Zt.width*a,height:u.height+Zt.height*a,bend:(u.bend??0)+Zt.bend*a+Zt.bounce*s})),e.gap=O(e.gap,Zt.gap,a),e.aim(0,Nr.rest+Nr.lift*s,a,0),e.move({turn:Lr.first*n+Lr.second*r,squash:Or.beat*s+Or.grin*o,ground:"plant"})}});V();var _c=.148,Bo={x:-.043,turn:-5.1,scale:1.054},Qt={x:-.037,y:.009,turn:-3.6,squash:.024,scale:.032},Dr={rest:.42,extra:.31},Ic=.013,Jt={yaw:-4.5,lean:-3.5,pitch:1,breath:.95,roll:1.5},Mr=z({id:"listen",duration:4.8,morph:.26,poster:.55,pose(t,e){let o=.74*e.bump(.04,.142,.22,.38)+e.bump(.43,.48,.65,.78)+.61*e.bump(.79,.836,.86,.98),n=O(o,e.level??0,e.input),r=e.wave(0,2);e.aim(Jt.yaw+Jt.lean*n,Jt.pitch+Jt.breath*r,.96,Jt.roll),e.liftEyes(Dr.rest+Dr.extra*n),e.move({x:Bo.x+Qt.x*n,y:Qt.y*n,turn:Bo.turn+Qt.turn*n,squash:Qt.squash*n-Ic*r,scale:Bo.scale+Qt.scale*n}),e.shut(e.blink(1.94,_c)*(1-n))}});var zo={anticipation:4,dip:-22,settle:3},wc=2.1,He={dip:.114,focus:.013,anticipation:-.013,settle:-.019},Fr=z({id:"nod",duration:.62,morph:.235,handoffLimit:.48,poster:.38,loop:!1,takeover:.12,pose(t,e){let o=e.bump(.083,.351,.412,.79),n=e.bump(.016,.32,.37,.74),r=e.bump(0,.105,.105,.21),s=e.bump(.611,.786,.786,1);e.aim(e.gaze.yaw,e.gaze.pitch+zo.anticipation*r+zo.dip*n+zo.settle*s);let c=e.expression==="focus"?He.focus*e.bump(.11,.33,.4,.58):0,a=e.expression==="smile"?wc*e.bump(.06,.32,.5,.91):0;e.expression==="drowsy"&&e.shut(.76*e.bump(.08,.36,.45,.73));let u=He.dip*o+c+He.anticipation*r+He.settle*s;e.move({turn:a,squash:u,ground:"plant"})}});var Ue={yaw:25,curiousYaw:28,pitch:16,roll:-3},te={x:-.065,y:.112,turn:-3,squash:.102,shrink:.05},Be={x:.179,y:-.053,turn:9.4,squash:-.019},Sc=.49,kr=z({id:"peek",duration:1.46,morph:.24,poster:.48,loop:!1,direction:"same",takeover:.66,protectBlink:{until:.55},pose(t,e){let o=e.bump(0,.19,.25,.6),n=e.bump(.235,.501,.659,.98),r=e.bump(.303,.551,.697,1),s=e.bump(.044,.154,.2,.297),c=e.bump(.061,.171,.34,.477),a=e.bump(.169,.335,.692,.916),u=e.direction,i=e.expression==="curious",l=i?0:e.expression==="unsure"?1:+(u>0);e.shut(s,l,"peek"),e.shut(c,1-l,"peek"),e.aim((i?Ue.curiousYaw:Ue.yaw)*u,Ue.pitch,a,Ue.roll*u),e.move({x:(te.x*o+Be.x*n)*u,y:te.y*o+Be.y*n,turn:(te.turn*o+Be.turn*r)*u,squash:te.squash*o+Be.squash*n,scale:1-te.shrink*o,ground:Sc})}});V();var Rc=.023,ze={yaw:19,pitch:-3,concern:-6,centering:.72},Wo={x:.082,turn:5.25,squash:.024};function Gr(t){return vt(t,0,.154,.154,.3)-.87*vt(t,.195,.37,.37,.508)+.51*vt(t,.366,.553,.553,.715)-.26*vt(t,.563,.748,.748,.95)}var Hr=z({id:"shake",duration:.96,morph:.27,poster:.155,loop:!1,direction:"same",takeover:.46,pose(t,e){let o=e.direction*Gr(t),n=Rc*Math.sin(Math.PI*t),r=e.direction*Gr(t+n),s=e.bump(0,.14,.77,1);e.aim(e.gaze.yaw*(1-ze.centering*s)+ze.yaw*r*e.gain,e.gaze.pitch+ze.pitch*s+(e.expression==="concern"?ze.concern*s:0),1,e.gaze.roll*(e.expression==="firm"?1-s:1)),e.move({x:Wo.x*o,turn:Wo.turn*o,squash:Wo.squash*s,ground:"plant"})}});j();V();var Ur=.415,qo={yaw:-4,pitch:-13,roll:1},Xo={x:-.044,turn:-9.5,squash:.142},Yo={pitch:1.5,turn:1.4,squash:.059},Br=z({id:"sleep",duration:4.4,morph:.46,poster:.2,allowActions:!1,pose(t,e){let o=U(t,0,Ur)-U(t,Ur,1),n=Math.sin(J*t);e.rest(),e.aim(qo.yaw,qo.pitch+Yo.pitch*o,1,qo.roll),e.move({x:Xo.x,turn:Xo.turn+Yo.turn*n,squash:Xo.squash-Yo.squash*o,ground:1})}});V();var Nc=.196,Lc=.18,Oc=6.4,Pc=2,Vo={yaw:2.2,pitch:4,lift:.21},Ko={yaw:-1.5,pitch:-2.6,lift:.09},zr={turn:.46,scale:.009},We={x:.032,turn:1.55,squash:-.009,scale:.017},qe={x:.008,turn:.42,squash:-.005,scale:.012},Wr=z({id:"speak",duration:5.2,morph:.32,poster:.18,pose(t,e){let o=e.level??0,n=O(e.bump(0,.138,.188,.417),o,e.input),r=(1-e.input)*e.bump(.456,.612,.708,.963);e.aim(Vo.yaw*n+Ko.yaw*r,Pc+Vo.pitch*n+Ko.pitch*r,.94,0),e.liftEyes(Vo.lift*n+Ko.lift*r);let s=e.blink(2.28,Nc),c=(1-o)*e.blink(4.02,Lc,Oc);e.shut(O(s,c,e.input));let a=O(e.bump(0,.13,.81,1),o,e.input),u=O(e.bump(.016,.166,.21,.455),o,e.input),i=(1-e.input)*e.bump(.472,.648,.721,.974);e.move({x:We.x*u+qe.x*i,turn:zr.turn*a+We.turn*u+qe.turn*i,squash:We.squash*u+qe.squash*i,scale:1+zr.scale*a+We.scale*u+qe.scale*i,ground:1})}});V();var jo={yaw:8,pitch:6,roll:1},Xe={narrow:.27,height:.204,widen:.28,gap:.028},qr={y:.014,squash:.02},ee={x:-.148,y:-.153,turn:-7.8,squash:-.049,shrink:.077},Ye={x:.015,y:.027,turn:1.1,squash:.024},Xr=z({id:"startle",duration:.7,morph:.29,poster:.29,loop:!1,takeover:.76,protectBlink:{until:.62},pose(t,e){let o=e.bump(0,.077,.077,.163),n=e.bump(.048,.232,.406,.877),r=e.bump(.012,.158,.507,.961),s=e.bump(.64,.81,.81,1);e.aim(jo.yaw,jo.pitch,.63*r,jo.roll),e.expression==="smile"?e.changeEyes(c=>({...c,bend:(c.bend??0)*(1-r),width:c.width*(1-Xe.narrow*r),height:c.height+Xe.height*r,oval:O(c.oval??0,1,r)})):e.liftEyes(.99*r,Xe.widen),e.move({x:ee.x*n+Ye.x*s,y:ee.y*n+qr.y*o+Ye.y*s,turn:ee.turn*n+Ye.turn*s,squash:qr.squash*o+ee.squash*n+Ye.squash*s,scale:1-ee.shrink*n,ground:0}),e.expression==="surprise"&&(e.gap+=Xe.gap*e.bump(.087,.18,.42,.75))}});var Yr={lift:11,dip:-7},Dc=-.084,$o={coil:2.3,bend:-8.6,sigh:1.8},Zo={coil:.071,reach:-.124,sigh:.043},Vr=z({id:"stretch",duration:1.96,morph:.28,poster:.53,loop:!1,takeover:.86,protectBlink:{until:.83},pose(t,e){let o=e.bump(0,.135,.135,.311),n=e.bump(.148,.442,.572,.827),r=e.bump(.307,.583,.616,.88),s=e.bump(.677,.814,.82,1),c=e.bump(.037,.213,.627,.825);e.shut(c,-1,"reach"),e.aim(0,Yr.lift,c,0),e.expression==="drowsy"&&e.aim(e.gaze.yaw,e.gaze.pitch+Yr.dip*e.bump(.71,.806,.832,1)),e.move({x:Dc*r,turn:$o.coil*o+$o.bend*r+$o.sigh*s,squash:Zo.coil*o+Zo.reach*n+Zo.sigh*s,ground:"plant"})}});var Mc=.172,Fc=.163,It={yaw:-21,sweep:40,pitch:24,rise:3,dip:6,roll:-3,twist:6},Lt={x:-.05,travel:.094,y:-.036,turn:-6.2,sweep:13.4,squash:-.012},Kr=z({id:"think",duration:5.6,morph:.32,poster:.57,pose(t,e){let o=e.bump(.31,.394,.675,.797),n=e.bump(.325,.459,.691,.867),r=e.bump(.47,.61,.69,.755),s=e.wave(.05,2);e.aim(It.yaw+It.sweep*o,It.pitch+It.rise*s-It.dip*r,.94,It.roll+It.twist*o),e.move({x:Lt.x+Lt.travel*n,y:Lt.y*s,turn:Lt.turn+Lt.sweep*n,squash:Lt.squash*s}),e.shut(e.blink(1.69,Mc)+e.blink(4.34,Fc))}});var oe={yaw:-3,pitch:4.8,curiousPitch:9.2,roll:-3.2,lift:.054},ne={x:.104,y:.018,turn:13,squash:.021,ground:.28},jr=z({id:"tilt",duration:1.08,morph:.27,poster:.47,loop:!1,takeover:.2,pose(t,e){let o=e.bump(.1,.338,.638,.965)-.107*e.bump(0,.104,.104,.212)-.05*e.bump(.771,.889,.889,1),n=e.bump(0,.187,.731,1),r=e.expression==="curious"?oe.curiousPitch:oe.pitch;if(e.aim(e.gaze.yaw+oe.yaw*n,e.gaze.pitch+r*n,1,e.gaze.roll+oe.roll*o),e.move({x:ne.x*o,y:ne.y*o,turn:ne.turn*o,squash:ne.squash*o,ground:ne.ground}),e.expression==="unsure"){let s=oe.lift*e.bump(.08,.27,.56,.94);e.changeEyes((c,a)=>a===0?{...c,dy:(c.dy??0)-s}:c)}}});var re={x:.018,y:-.017,turn:3.6,rebound:.52,squash:.012},$r=z({id:"wink",duration:.48,morph:.18,poster:.35,loop:!1,takeover:0,protectBlink:{until:1,tail:.12},pose(t,e){let o=e.bump(.063,.263,.45,.76),n=e.bump(.008,.339,.466,.973),r=e.bump(.7,.837,.837,1),s=e.expression==="unsure"?-1:1;e.shut(o,+(s>0),"wink"),e.move({x:s*re.x*n,y:re.y*n,turn:s*(re.turn*n-re.rebound*r),squash:re.squash*o})}});V();var kc=.145,Ve={yaw:-18,sweep:36,pitch:-13,drop:8},Qo={x:-.032,turn:-1.8,squash:.047},Ke={x:.075,y:.011,turn:3.9,squash:.022},Zr=z({id:"work",duration:3.2,morph:.36,poster:.315,pose(t,e){let o=.54*U(t,.085,.165)+.46*U(t,.241,.321)-U(t,.376,.444),n=.63*U(t,.524,.594)+.29*U(t,.684,.747)-.92*U(t,.809,.886),r=e.bump(.38,.457,.783,.864),s=e.bump(.109,.35,.36,.526)+e.bump(.53,.756,.8,.967);e.aim(Ve.yaw+Ve.sweep*(o+n),Ve.pitch-Ve.drop*r,.96,0),e.move({x:Qo.x+Ke.x*s,y:Ke.y*r,turn:Qo.turn+Ke.turn*s,squash:Qo.squash+Ke.squash*r,ground:1}),e.shut(e.blink(2.96,kc))}});var Qr=[Rr,Mr,Kr,Zr,Wr,Br],Jr=[Fr,Hr,jr,yr,Xr,wr,Pr,$r,kr,Vr],Df=Object.freeze(Qr.map(({id:t,duration:e,posterFor:o,follow:n})=>Object.freeze({id:t,duration:e,poster:o(),follow:n}))),Mf=Object.freeze(Jr.map(({id:t,duration:e,posterFor:o,durationFor:n})=>Object.freeze({id:t,duration:e,posterFor:o,durationFor:n}))),ts="idle",Gc=bt(Jr),Hc=bt(Qr);function es(t){let e=typeof t=="string"?Hc(t):ko(t,"state");if(!e)throw new TypeError("Expected a behavior or built-in state ID");return e}function Ot(t,e){if(e!==void 0&&e!=="left"&&e!=="right")throw new TypeError("Expected left or right");let o=typeof t=="string"?Gc(t):ko(t,"action");if(!o)throw new TypeError("Expected a gesture or built-in action ID");return o}j();V();var yt=3.05/2-.065,Uc=10,os=Tt.map(t=>[Math.cos(t),Math.sin(t)]);function ns(t,e,o){let{radii:n,zoom:r,shiftY:s}=t,{turn:c,squash:a,scale:u,ground:i}=e;if(a<=-1||u<=0||!Object.values(e).every(Number.isFinite))throw new RangeError("Expected a finite pose with positive body dimensions");let l=e.x+(o?.x??0),f=nt(c)+(o?.roll??0),d=Math.cos(f),p=Math.sin(f),h=u*r,m=e.y+s+(o?.y??0);function g(C){let N=h*C,I=h/C,L=0,y=0,S=0,w=0,P=0;for(let k=0;k<n.length;k++){let K=n[k],X=K*os[k][0]*N,x=K*os[k][1],v=x*I,G=X*d-v*p,H=X*p+v*d;L=Math.min(L,G),y=Math.max(y,G),S=Math.min(S,H),w=Math.max(w,H),P=Math.max(P,x)}P*=r;let F=m+(P-w)*i;return{left:L,right:y,low:S,high:w,lift:F,scaleX:N,scaleY:I,foot:P}}function A(C){return a<0?Math.max(C.high+C.lift,-C.low-C.lift)>yt:Math.max(C.right+l,-C.left-l)>yt}let E=g(1+a);if(a!==0&&A(E)){let C=1,N=1+a;for(let I=0;I<Uc;I++){let L=(C+N)/2;A(g(L))?N=L:C=L}E=g(C)}let T=Math.max(E.right-E.left,E.high-E.low);if(T>2*yt){let C=2*yt/T;E.left*=C,E.right*=C,E.low*=C,E.high*=C,E.scaleX*=C,E.scaleY*=C,E.lift=m+(E.foot-E.high)*i}return{...E,roll:f,x:Z(l,-yt-E.left,yt-E.right),y:Z(E.lift,-yt-E.low,yt-E.high)}}function rs(t,e,o){let n=ns(t,e,o);return n.y-t.shiftY-(o?.y??0)+(n.high-n.foot)}function ss(t,e,o){let{x:n,y:r,scaleX:s,scaleY:c,roll:a}=ns(t,e,o);return{x:n,y:r,scaleX:s,scaleY:c,roll:a}}V();V();var Bc=26,zc=11,Wc=.75;function as(t,e,o){let n=e?Bc:zc,r=o===void 0?void 0:t,s=o,c=t,a=0,u=0,i=0;function l(p){let h=s??0,m=n*Math.max(0,p-c);if(m===0)return[a,u,i];let g=Math.exp(-m);if(g===0)return[h,h,h];let A=a-h,E=u-h;return[h+A*g,h+(E+A*m)*g,h+(i-h+(E+A*m/2)*m)*g]}function f(p,h){p!==s&&(p!==void 0&&(r??=h),[a,u,i]=l(h),p===void 0&&(a=i,u=i),s=p,c=h)}function d(p){if(r===void 0)return{};let h=Math.min(Wc,r-t),m=h<=0?1:U(p-r,0,h);return m===0?{}:{level:l(p)[2],input:m}}return{at:d,set:f}}var is=1e-9;function Jo(t,e,o,n){let r=e+t.morph,s=as(e,t.id==="speak",n),c=[];function a(l,f=l){c=c.filter(p=>p.until+t.duration>=l);let d=c.at(-1);d&&d.until>=l?d.until=f:f>l&&c.push({from:l,until:f})}function u(l,f,d=s.at(l)){return t.pose(l-e,{...f,idleOffset:o,...d,suppressBlink(p){let h=l+p;return c.some(({from:m,until:g})=>h>=m-is&&h<=g+is)}})}function i(l){a(l);let f=s.at(l);return{pose:(d,p)=>u(d,p,f),protect:a}}return{state:t,startedAt:e,morphEnd:r,voiceAt:s.at,setLevel:s.set,pose:u,protect:a,leave:i}}V();V();var qc=2,je=[],Xc=1e-5,Yc=1e-6,Vc=1e-8,Kc=.999,jc=.91,$c=2.15,Zc=10,Qc=4/3*Math.tan(Math.PI/8),cs=4/3*Math.tan(Math.PI/16);function Jc(t,e){function o(r,s){return{x:t*(Math.sin(r)+s*cs*Math.cos(r)),y:e*(-Math.cos(r)+s*cs*Math.sin(r))}}let n=[o(0,0)];for(let r=0;r<8;r++){let s=r*Math.PI/4,c=s+Math.PI/4;n.push(o(s,1),o(c,-1),o(c,0))}return n}function tl({width:t,height:e,bend:o=0,oval:n=0}){if(Math.abs(t-e)<Xc||n>Kc)return Jc(t/2,e/2);let r=e>t,s=Math.max(t,e),c=Math.min(t,e)/2,a=Math.max(Yc,(s/2-c)*(1-n)),u=s/(2*(a+c)),i=r?0:Math.min(a*jc,a**2/($c*c)),l=Z(o,-i,i),f=2*Math.atan(l/a),d=Math.sin(f),p=Math.cos(f),h=4/3*Math.tan(f/4),m=Math.abs(l)<Vc?a/3:h*(a**2+l**2)/(2*l),g=m+h*c,A=m-h*c;function E(I,L){return{x:a+I*p+L*d,y:l/2+I*d-L*p}}let T=c*Qc,C=[{x:0,y:-l/2-c},{x:g,y:-l/2-c},E(-g,c),E(0,c),E(T,c),E(c,T),E(c,0),E(c,-T),E(T,-c),E(0,-c),E(-A,-c),{x:A,y:-l/2+c},{x:0,y:-l/2+c}],N=C.slice(0,-1).reverse().map(({x:I,y:L})=>({x:-I,y:L}));return[...C,...N].map(({x:I,y:L})=>r?{x:-L,y:I*u}:{x:I*u,y:L})}function ls(t){let{width:e,height:o,bend:n=0,oval:r=0}=t;for(let c of je)if(c.width===e&&c.height===o&&c.bend===n&&c.oval===r)return c.points;let s=Ne(tl(t),Zc);return je.length===qc&&je.shift(),je.push({width:e,height:o,bend:n,oval:r,points:s}),s}var se=.68,us=1-se,tn=.964,fs=.265,el=.18,ol=1-1e-10;function nl(t,e){let{yaw:o,pitch:n,roll:r}=t.gaze,s=Math.sin(nt(o)),c=Math.cos(nt(o)),a=Math.sin(nt(n)),u=Math.cos(nt(n)),i=Math.sin(nt(r)),l=Math.cos(nt(r)),f=c*l+s*a*i,d=u*i,p=(s*a*l-c*i)*se,h=se*u*l+us,{gap:m}=t;function g(N,I){let L=se*(f*tn-I*s*u*fs)+us*tn,y=se*(d*tn+I*a*fs),S=Math.cos(nt(N.tilt)),w=Math.sin(nt(N.tilt)),P=L*S+p*w,F=y*S+h*w,k=(p*S-L*w)*N.open,K=(h*S-y*w)*N.open,X=-1/0;if(!Number.isFinite(P+F+k+K))throw new RangeError("Eye transform must be finite");let x=ls(N).map(({x:v,y:G})=>{let H=P*v+k*G;return X=Math.max(X,-I*H),{x:H,y:F*v+K*G}});return{width:N.width,height:N.height,matrix:[P,F,k,K],points:x,inner:X,y:(N.dy??0)+I*m*d/2}}let A=g(t.eyes[0],-1),E=g(t.eyes[1],1),T=Math.max(f*m,A.inner+E.inner+el)/2;return{eyes:[{...A,x:-T},{...E,x:T}],dx:s*u*e.travel[0],dy:-a*e.travel[1]}}function ds(t,e){let{eyes:o,dx:n,dy:r}=nl(t,e),{faceY:s,safeRadii:c}=e,a=1;for(let u of o)for(let i of u.points){let l=n+u.x+i.x,f=s+r+u.y+i.y;if(!Number.isFinite(l)||!Number.isFinite(f))throw new RangeError("Eye coordinates must be finite");let d=Math.atan2(f,l),p=Math.min(Yt(c,d),Yt(e.radii,d));if(p<=0)return[];let h=Math.hypot(l,f);h>0&&(a=Math.min(a,p*ol/h))}return a>0?o.map(u=>{let i=(n+u.x)*a,l=(s+r+u.y)*a,[f,d,p,h]=u.matrix;return{x:i,y:l,width:u.width,height:u.height,matrix:[f*a,d*a,p*a,h*a],points:u.points.map(m=>({x:i+a*m.x,y:l+a*m.y}))}}):[]}V();function $e(t,e){let{gaze:o}=t;return n=>({...t,gaze:{yaw:o.yaw+(n.yaw-e.yaw),pitch:o.pitch+(n.pitch-e.pitch),roll:o.roll+(n.roll-e.roll)}})}function Ze(t,e,o){if(o===0)return t;if(o===1)return e;let n=t.stance,r=e.stance;return{...Kn(t,e,o),stance:{x:O(n.x,r.x,o),y:O(n.y,r.y,o),turn:O(n.turn,r.turn,o),squash:O(n.squash,r.squash,o),scale:O(n.scale,r.scale,o),ground:O(n.ground,r.ground,o)}}}function ps(t,e,o,n){let r=ss(e,t.stance,n);if(!Object.values(r).every(Number.isFinite))throw new RangeError("Body transform must be finite");let s=o===void 0?t:wo(t,o*Math.sqrt(r.scaleX*r.scaleY));return{transform:r,body:{radii:fr(e)},eyes:ds(s,e)}}j();V();function en(t,e,o){let n=e+qt;return o?1-(1-Xt(t,e,n))**3:U(t,e,n)}function on(t,e){let o=t,n=t,r,s=!1;function c(i){return r!==void 0&&i<r+qt}function a(i){return r===void 0||!c(i)?n:e(o,n,en(i,r,s))}function u(i,l){i!==n&&(o=l===void 0?i:a(l),s=l!==void 0&&c(l),n=i,r=l)}return{at:a,redirect:u}}function nn(t){let{shape:e,face:o,idleOffset:n=0}=t,r=on(e,pr),s=on(o.gaze,Io),c=o,a,u=Me,i=0,l,f=Jo(t.state,t.now??0,n),d,p;function h(x){return x<f.morphEnd?d:void 0}function m(x){return!!x&&"snapshot"in x&&x.hasGesture}function g(x){return p&&(p.audioTime??x)<p.startedAt+p.duration?p:void 0}function A(x){return a&&x<a.start+qt?a:void 0}function E(x,v=c){return{character:v,eyes:v.eyes,gap:v.gap,gaze:s.at(x),look:u}}function T(x,v,G,H=f.voiceAt(x)){let R=E(x,v),M=f.pose(x,R,H);if(!G)return M;let Y="snapshot"in G?G.snapshot(M.gaze):G.pose(x,R);return Ze(Y,M,U(x,f.startedAt,f.morphEnd))}function C(x,v,G=f.voiceAt(x)){let H=T(x,c,v,G),R=A(x);if(!R)return H;let{from:M}=R,Y=typeof M=="function",tt=Y?M(H.gaze):T(x,M,v,G);return Ze(tt,H,en(x,R.start,Y))}function N(x){let v=f.voiceAt(x);return{base:C(x,h(x),v),voice:v,silhouette:r.at(x)}}function I(x,{base:v,voice:G,silhouette:H}=N(x)){let R=g(x);if(!R)return v;let{clip:M,duration:Y,interrupted:tt,direction:ht}=R,Q=(R.audioTime??x)-R.startedAt,et=Q/Y,_t=M.pose(et*M.duration,{...v,footOffset:()=>rs(H,v.stance,l),look:u,direction:ht,character:R.character,...G});if(tt&&Q<tt.duration){let mt=Xt(Q,0,tt.duration);return Ze(tt.pose(v.gaze),_t,mt*mt*(3-2*mt))}return _t}function L(x,v){if(!x.direction)return 1;if(v)return v==="left"?-1:1;if(f.state.follow&&i!==0)return i<0?-1:1}function y(x,v,G,H){if(!f.state.allowActions)return;let R=g(v);if(f.state.id==="speak"&&x.id==="nod"&&R?.clip===x)return;let M=x.durationFor(c);if(!Number.isFinite(M)||M<=0)throw new RangeError("Invalid action duration");let Y=h(v),tt=m(Y),ht=x.morph>0&&(tt||!!R),Q=L(x,G),et,_t;if(!Q||ht){et=N(v);let Ae=I(v,et),xt=Ae.gaze.yaw<0,xo=x.direction==="opposite"?!xt:xt;if(Q??=xo?-1:1,tt&&(et.base=C(v,void 0,et.voice)),ht){let vo=tt?f.morphEnd-v:0;_t={pose:$e(Ae,et.base.gaze),duration:Math.min(Math.max(x.morph,vo),M*x.handoffLimit)}}}tt&&(d=void 0);let mt=x.protectBlink,Bt=mt?v+M*mt.until+(mt.tail??0):v;return f.protect(v,Bt),Y&&"protect"in Y&&Y.protect(v,Bt),p={clip:x,duration:M,direction:Q,character:c,interrupted:_t,startedAt:H?.start??v,audioTime:H?.time},et}function S(x,v,G){if(p?.audioTime!==void 0)if(v===void 0){let H=p.audioTime-p.startedAt;p={...p,startedAt:x-H,audioTime:void 0}}else v<p.audioTime?p=void 0:p.audioTime=v;v!==void 0&&G!==void 0&&!g(x)&&y(Ot("nod"),x,void 0,{start:G,time:v})}function w(x,v,G){let H=Jo(x,v,n,G),R=h(v),M=g(v);if(M||R||typeof A(v)?.from=="function"){let Y=x.morph>0?I(v):void 0;d=Y&&{snapshot:$e(Y,H.pose(v,E(v)).gaze),hasGesture:!!M||m(R)},a=void 0}else d=x.morph>0?f.leave(v):void 0;p=void 0,f=H}function P(x,v=x.mix>0?x.yaw:0,G){u=x,i=v,l=G}function F(x,v){x!==c&&(Re(c,x)||(a=v===void 0?void 0:{start:v,from:k(x,v)}),Se(c.gaze,x.gaze)||s.redirect(x.gaze,v),c=x)}function k(x,v){if(!A(v))return c;let G=h(v);return $e(C(v,G),T(v,x,G).gaze)}function K(x,v){f.setLevel(x,v)}function X(x,v,G,H){let R=(G&&y(G,x,H))??N(x);return ps(I(x,R),R.silhouette,v,l)}return{syncAccent:S,setState:w,play:y,setShape:r.redirect,setFace:F,setLook:P,setLevel:K,sample:X}}j();Pt();j();var ms=`#version 300 es
precision highp float;

const int RADIAL_SAMPLES = ${q};
const float TAU = ${J};
const float ANTIALIAS_HALF_WIDTH = 0.69;
const float MIN_PIXEL_WIDTH = 1e-6;
const float ANGLE_EPSILON = 1e-8;

in vec2 p;
uniform vec4 radii[RADIAL_SAMPLES / 4];
uniform vec3 ink;
out vec4 result;

float coverage(float distanceToEdge) {
  vec2 gradient = vec2(dFdx(distanceToEdge), dFdy(distanceToEdge));
  float w = ANTIALIAS_HALF_WIDTH * max(length(gradient), MIN_PIXEL_WIDTH);
  return 1.0 - smoothstep(-w, w, distanceToEdge);
}

float sampleAt(int index) {
  int wrapped = index & (RADIAL_SAMPLES - 1);
  return radii[wrapped >> 2][wrapped & 3];
}

float radiusAt(vec2 v) {
  float sampleIndex = atan(v.y, v.x + ANGLE_EPSILON) * (float(RADIAL_SAMPLES) / TAU);
  int i = int(floor(sampleIndex));
  float t = fract(sampleIndex);
  float a = sampleAt(i - 1);
  float b = sampleAt(i);
  float c = sampleAt(i + 1);
  float d = sampleAt(i + 2);

  float m0 = 0.5 * (c - a);
  float m1 = 0.5 * (d - b);
  float quadratic = 3.0 * (c - b) - 2.0 * m0 - m1;
  float cubic = 2.0 * (b - c) + m0 + m1;
  return b + t * (m0 + t * (quadratic + t * cubic));
}

void main() {
  float mask = coverage(length(p) - radiusAt(p));
  result = vec4(ink, 1.0) * mask;
}
`;Dt();var sl=1.125;function Es(t,e){let o,{place:n,path:r,drawPath:s}=e;function c(a,u,i){let{transform:l,eyes:f,body:{radii:d}}=a,p=Rt*u/Math.min(l.scaleX,l.scaleY);function h(){i&&t.bindVertexArray(null)}return{body(m){i?.(),o??=ut(t,ft,ms);let g=o,A=Math.max(...d)*sl+p;n(g,l,u),g.set("bounds",0,0,A,A),g.setArray("radii",d,4),g.set("ink",...m),t.drawArrays(t.TRIANGLE_STRIP,0,4),h()},eyes(m){if(f.length){i?.(),n(r,l,u);for(let g of f)s(g.points,m,p);h()}}}}return{prepare:c,dispose:()=>o?.dispose()}}var al=Symbol("material");function ae(t){return t[al]}function gs(t,e){let o=Es(t,e);return{drawBody(n,r,s){let c=o.prepare(n,s);c.body(r.body),c.eyes(r.eyes)},dispose:o.dispose}}var yn="flat",Eo={type:yn},vn={flat:Eo,plush:{type:"plush",brush:!1},sticker:{type:"sticker"},matrix:{type:"matrix"}},R0={type:"plush",brush:!0},N0={plush:()=>Promise.resolve().then(()=>(aa(),sa)).then(t=>t.createPlush),sticker:()=>Promise.resolve().then(()=>(ma(),ha)).then(t=>t.createSticker),matrix:()=>Promise.resolve().then(()=>(va(),xa)).then(t=>t.createMatrix)},ya=new Map;function _a(t){if(typeof t=="string")return Object.hasOwn(vn,t)?vn[t]:void 0;if(t?.type==="custom"&&typeof ae(t)=="function")return t;if(t?.type==="plush"){if(gt(t,["type","brush"],"plush"),t.brush!==void 0&&typeof t.brush!="boolean")throw new TypeError("Expected a boolean for plush.brush");return t.brush?R0:vn.plush}}function _n(t){return t.type==="custom"?t.contact:t.type==="plush"&&t.brush}function Ia(t){if(t.type==="custom")return ae(t);let{type:e}=t;return e==="flat"?gs:ya.get(e)??N0[e]().then(o=>(ya.set(e,o),o))}function wa(t,e){if(t===e)return!0;if(t.type!=="custom"||e.type!=="custom"||ae(t)!==ae(e))return!1;let o=t.options,n=e.options;return Object.keys(o).every(r=>Object.is(Reflect.get(o,r),Reflect.get(n,r)))}var L0=Ot("nod"),O0=1/30;function Sa(t,e){gt(t,["time","accents","ended"],"speech");let{time:o,accents:n,ended:r=!1}=t;if(At(o,"speech time",0),typeof r!="boolean")throw new TypeError("Expected a boolean speech end flag");if(!Array.isArray(n))throw new TypeError("Expected an array of accent times");if(n!==e?.accents){let s=0;for(let c of n)s=At(c,"accent time",s)}return{time:o,accents:n,ended:r}}function Ra(t,e,o){if(!t||t.ended)return;let{accents:n}=t,r=o&&t.time>=o.time-O0,s=r?Math.max(o.time,t.time):t.time,c=r?o.consumed:-1,a=L0.posterFor(e),u=0,i=n.length;for(;u<i;){let f=Math.floor((u+i)/2),d=n[f];d<s||d<=c?u=f+1:i=f}let l=n[u];if(l!==void 0&&l-a<=s){let f=l-a,d=o&&o.time<=f?f:s;return{time:s,consumed:l,start:d}}return{time:s,consumed:c,start:void 0}}var P0=Object.keys({state:!0,shape:!0,expression:!0,view:!0,theme:!0,color:!0,material:!0,size:!0,paused:!0,follow:!0,level:!0,speech:!0,onMaterialError:!0,onRenderStatus:!0}),D0=320;function M0(t,e){let{state:o=ts,shape:n=Po,expression:r=So,material:s=yn,theme:c="light",color:a,size:u=D0,paused:i=!1,follow:l=!1,view:f="auto"}=t;if(c!=="light"&&c!=="dark")throw new TypeError("Expected a light or dark theme");if(typeof i!="boolean"||typeof l!="boolean")throw new TypeError("Expected boolean paused and follow options");At(u,"size",Number.MIN_VALUE);let d=Ar(n),p=tr(r),h=_a(s);if(!p)throw new TypeError("Invalid expression");if(!h)throw new TypeError("Invalid material");let m=Oo(a===void 0?d.color:a,c);if(!m)throw new TypeError("Invalid color");let g=er(p,f),A=e&&Se(e.face.gaze,g.gaze)&&Re(e.face,g);return{state:es(o),shape:d.shape,face:A?e.face:g,material:e&&wa(e.material,h)?e.material:h,colors:e&&Er(e.colors,m)?e.colors:m,size:u,paused:i,follow:l}}function go(t,e){gt(t,P0,"avatar");let{level:o,speech:n,onRenderStatus:r,onMaterialError:s}=t;if(r!==void 0&&typeof r!="function")throw new TypeError("Expected an onRenderStatus function");if(s!==void 0&&typeof s!="function")throw new TypeError("Expected an onMaterialError function");return o!==void 0&&At(o,"level",0,1),{scene:M0(t,e?.scene),level:o,speech:n===void 0?void 0:Sa(n,e?.speech),onRenderStatus:r,onMaterialError:s}}function Na(t,e){return t.paused&&e.paused&&t.state===e.state&&t.face===e.face&&t.shape===e.shape&&t.colors===e.colors&&t.material===e.material&&t.size===e.size}var k0={},F0=k0.env?.DEV,La=new Set;function In(t){F0&&!La.has(t)&&(La.add(t),console.warn(`[Bloub] ${t}`))}function Ao(t,e,o){return t.width===e&&t.height===o?!1:(t.width=e,t.height=o,!0)}j();j();Pt();fo();Dt();function Oa(t){let e=t.createVertexArray();if(!e)throw new Error("Unable to allocate a vertex array");let o=new Float32Array(it*2),n;try{n=ut(t,ft,js)}catch(i){throw t.deleteVertexArray(e),i}function r(){t.useProgram(null),t.deleteVertexArray(e),n.dispose()}function s(){t.bindVertexArray(e),t.enable(t.BLEND),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA)}function c(i,{scaleX:l,scaleY:f,x:d,y:p,roll:h},m){let g=Math.cos(h),A=Math.sin(h);i.use(),i.set("model",g*l,A*l,-A*f,g*f),i.set("view",d,p,2/(m*t.drawingBufferWidth),-2/(m*t.drawingBufferHeight))}function a(i,l,f){let d=1/0,p=-1/0,h=1/0,m=-1/0;for(let A=0;A<l.length;A++){let{x:E,y:T}=l[A];o[A*2]=E,o[A*2+1]=T,d=Math.min(d,E),p=Math.max(p,E),h=Math.min(h,T),m=Math.max(m,T)}i.use(),i.set("bounds",(d+p)/2,(h+m)/2,(p-d)/2+f,(m-h)/2+f);let g=l.length===it?o:o.subarray(0,l.length*2);i.setArray("points",g,2),i.set("count",l.length)}function u(i,l,f){a(n,i,f),n.set("tint",...l),t.drawArrays(t.TRIANGLE_STRIP,0,4)}return{bind:s,dispose:r,place:c,drawPath:u,uploadPath:a,path:n}}var Ht=class extends Error{constructor(e){super("Material initialization failed",{cause:e})}};function G0(t){if(t.body.radii.length!==q)throw new RangeError("Expected "+q+" radii");for(let e of t.eyes)if(e.points.length===0||e.points.length>it)throw new RangeError("Expected 1 to "+it+" eye points")}function Pa(t){let e=Oa(t),o=new Map;function n(a){let{create:u,owner:i,onCleanupError:l}=a,f=o.get(u);if(!f){try{f={surface:u(t,e),owners:new Map,releaseDepth:0}}catch(d){throw new Ht(d)}o.set(u,f)}return f.owners.set(i,l),f.surface}function r({create:a,owner:u}){let i=o.get(a),l=i?.owners.get(u);if(!(!i||!l)){i.owners.delete(u),i.owners.size===0&&o.delete(a),i.releaseDepth++;try{i.surface.release?.(u)}catch(f){l("release",f)}finally{if(i.releaseDepth--,i.releaseDepth===0&&i.owners.size===0)try{i.surface.dispose()}catch(f){l("dispose",f)}}}}function s(){for(let[a,u]of o)for(let i of u.owners.keys())r({create:a,owner:i});e.dispose()}function c(a,u,i){G0(a);let l=n(i),{drawingBufferWidth:f,drawingBufferHeight:d}=t,p=3.05/Math.min(f,d);e.bind(),t.viewport(0,0,f,d),t.clear(t.COLOR_BUFFER_BIT),l.drawBody(a,u,p,i)}return{draw:c,dispose:s,release:r}}var Da={alpha:!0,premultipliedAlpha:!0,depth:!1,stencil:!1,antialias:!1},wn=new WeakMap;function Ma(t,e){let o=t.canvas,n=new Map,r,s=!1;function c(m){let g=Array.from(n.keys());for(let A of g)if(n.has(A))try{A[m]()}catch(E){reportError(E)}}function a(){for(let m of n.values())m?.transferFromImageBitmap(null)}function u(){s||(s=!0,queueMicrotask(()=>{s=!1,t.isContextLost()&&a()}))}function i(m){m.preventDefault();let g=r;r=void 0,g?.dispose(),a(),c("onLost")}function l(){c("onRestored")}function f(m){let g=o.transferToImageBitmap();try{m.transferFromImageBitmap(g),u()}catch(A){throw g.close(),A}}function d({width:m,height:g},A,E,T,C){if(t.isContextLost())return!1;try{return Ao(o,m,g),r??=Pa(t),r.draw(E,T,C),t.isContextLost()?!1:(A&&f(A),!0)}catch(N){if(t.isContextLost())return!1;throw N}}function p(){n.size>0||(o.removeEventListener("webglcontextlost",i),o.removeEventListener("webglcontextrestored",l),r?.dispose(),e?.())}function h(m,g,A){let E,T=!1,C={onLost(){E=void 0,A.onLost()},onRestored:A.onRestored};n.set(C,g);function N(){let L=E;E=void 0,L&&r?.release(L)}function I(){if(n.has(C))try{N(),g?.transferFromImageBitmap(null)}finally{n.delete(C),p()}}return{renew(){T=!0},draw(L,y,S){if(!n.has(C))return!1;let{create:w}=S;if(!T&&E?.create===w)return d(m,g,L,y,{...S,owner:E.owner});let P={},F=!1;try{return F=d(m,g,L,y,{...S,owner:P}),F}finally{F?(N(),E={create:w,owner:P},T=!1):r?.release({create:w,owner:P})}},release:N,disconnect:I}}return o.addEventListener("webglcontextlost",i),o.addEventListener("webglcontextrestored",l),{connect:h,releaseIfIdle:p}}function H0(t){let e=t.createElement("canvas").getContext("bitmaprenderer");return window.OffscreenCanvas?.prototype.transferToImageBitmap!==void 0&&e?.transferFromImageBitmap!==void 0}function U0(t){let e=wn.get(t);if(e)return e;if(!H0(t))return;let o=new OffscreenCanvas(1,1).getContext("webgl2",Da);if(!o)return;let n=Ma(o,()=>{wn.delete(t),o.getExtension("WEBGL_lose_context")?.loseContext()});return wn.set(t,n),n}function B0(t,e){let o=U0(t.ownerDocument);if(o)try{let n=t.getContext("bitmaprenderer");return n?o.connect(t,n,e):void 0}finally{o.releaseIfIdle()}}function z0(t,e){let o=t.getContext("webgl2",{...Da,preserveDrawingBuffer:!0});return o?Ma(o).connect(t,null,e):void 0}function Fa(t,e){let o;try{o=B0(t,e)}catch{}return o??z0(t,e)}var ka=1.7;function Ga(t){let e,o=!1,n=null,r=null,s=null;function c(f){let d=f.clientX,p=f.clientY,h=f.pointerType==="touch";if(!h&&(f.type==="pointerenter"||f.type==="pointermove")&&(n={x:d,y:p}),!o||!f.isPrimary)return;let m=(f.buttons&1)!==0;r=h&&!m?null:{x:d,y:p,pressed:m},f.type==="pointerdown"&&(s=r)}function a(f){f.pointerType!=="touch"&&(n=null),f.isPrimary&&(r=null,f.type==="pointercancel"&&(s=null))}function u(f){if(o=f,f||(r=null,s=null),e)return;e=new AbortController;let{signal:d}=e;for(let p of["pointerenter","pointermove","pointerdown","pointerup"])t.addEventListener(p,c,{signal:d});t.addEventListener("pointerleave",a,{signal:d}),t.addEventListener("pointercancel",a,{signal:d})}function i(){e?.abort(),e=void 0,r=null,s=null,n=null}function l(f){let d=f?n:null,p=r?.pressed?r:s??r;if(s=null,!d&&!p)return null;let{left:h,top:m,right:g,bottom:A,width:E,height:T}=t.getBoundingClientRect();function C({x:I,y:L}){return I>=h&&I<g&&L>=m&&L<A}let N=3.05/Math.min(E,T);return{gaze:d&&C(d)?{x:((d.x-h)/E-.5)*ka,y:((d.y-m)/T-.5)*ka}:null,contact:p&&C(p)?{x:(p.x-h-E/2)*N,y:(p.y-m-T/2)*N,pressed:p.pressed}:null}}return{start:u,stop:i,read:l}}V();var Ha={x:0,y:0,strength:0},W0=11,q0=.001,X0=.021,Y0=.016,V0=.079;function K0(t,e,o){if(!e&&t.strength<q0)return Ha;let n=1-Math.exp(-W0*o);return{x:O(t.x,e?.x??0,n),y:O(t.y,e?.y??0,n),strength:O(t.strength,e?1:0,n)}}function Ua(t=0){let e=0,o,n;function r(){o=void 0}function s(a,u,i,l){let{scene:f}=a,{state:d,shape:p,face:h,paused:m,size:g}=f,A=o??u;o=m?void 0:Math.max(A,u);let E=o===void 0?0:(o-A)/1e3;e+=E;let T=n;n=void 0;let C=T?.scene.state!==d,N=T?.scene.shape!==p||T.scene.face!==h;if(m&&C)return nn({state:d,shape:p,face:h}).sample(d.posterFor(),g);let I=T?.engine??nn({state:d,shape:p,face:h,now:e,idleOffset:t}),L=d.id==="speak"?a.speech:void 0,y=L?.ended?0:a.level;if(T&&C&&I.setState(d,e,y),T&&N){let X=m?void 0:e;I.setShape(p,X),I.setFace(h,X)}let S=K0(T?.attention??Ha,i,E),{x:w,y:P,strength:F}=S;I.setLook(br(w,P,F),i?.x??0,{x:X0*w,y:Y0*P,roll:V0*w});let k=T?.speech;m||(I.setLevel(y,e),k=Ra(L,h,k),(k||T?.speech)&&I.syncAccent(e,k?.time,l?void 0:k?.start));let K=I.sample(e,g,l?.action,l?.direction);return n={engine:I,scene:f,attention:S,speech:k},K}function c(){r(),e=0,n=void 0}return{get clock(){return e},sample:s,rewind:c,suspend:r}}var Sn;function j0(){let t=new Set,e=requestAnimationFrame(o);function o(n){if(t.size){e=requestAnimationFrame(o);for(let r of Array.from(t))try{t.has(r)&&r(n)}catch(s){reportError(s)}}}return{listeners:t,cancel:()=>cancelAnimationFrame(e)}}function Ba(t){Sn??=j0();let{listeners:e,cancel:o}=Sn;return e.add(t),()=>{e.delete(t)&&e.size===0&&(Sn=void 0,o())}}function za(t,e){let o,n,r;function s(){return r&&"create"in r?r:n}function c(l,f,d){let p=l.type==="custom"||l.type==="plush"?l:l.type;e.report({material:p,phase:f,cause:d})}function a(l,f=!1){if(f)t.renew();else if(o===l&&(n||r))return;o=l,u(l)}function u(l){if(r?.settings===l)return;if(n?.settings===l){r=void 0;return}function f(h){r={create:h,settings:l,onCleanupError:(m,g)=>c(l,m,g)}}let d=Ia(l);if(typeof d=="function"){f(d);return}let p={settings:l};r=p,d.then(h=>{r===p&&!e.destroyed&&(f(h),e.refresh())},h=>{r!==p||e.destroyed||(r=void 0,c(l,"load",h),n||(u(Eo),e.refresh()))})}function i(l,f,d,p){for(;!e.destroyed;){let h=s();if(!h)return"loading";let{settings:m}=h;try{return t.draw(l,f.colors,{...h,clock:d,size:f.size,still:f.paused,contact:_n(m)?p:null})?(h===r&&(n=h,r=void 0),"ready"):"lost"}catch(g){if(g instanceof Ht?c(m,"create",g.cause):c(m,"draw",g),h===r?r=void 0:(n=void 0,t.release()),!n&&!r&&!e.destroyed){if(m.type==="flat")throw g;u(Eo)}}}}return{get drawable(){return s()!==void 0},get contact(){let l=s();return l!==void 0&&_n(l.settings)},select:a,draw:i}}var $0=4096;function Rn(t,e){let o=t.getBoundingClientRect(),n=o.width||e,r=o.height||e,s=t.ownerDocument.defaultView.devicePixelRatio,c=Math.min(s,$0/Math.max(n,r));return Ao(t,Math.max(1,Math.round(n*c)),Math.max(1,Math.round(r*c)))}function Wa(t,e){let o=t.ownerDocument,n=o.defaultView,r=new AbortController,{signal:s}=r,c;function a(){let f=n.matchMedia(`(resolution: ${n.devicePixelRatio}dppx)`);function d(){a(),e.onResize()}f.addEventListener("change",d,{signal:s,once:!0})}let u=new n.ResizeObserver(e.onResize),i=new n.IntersectionObserver(f=>{let d=f.at(-1).isIntersecting;d!==c&&(c=d,e.onVisibilityChange())});u.observe(t),i.observe(t),o.addEventListener("visibilitychange",e.onVisibilityChange,{signal:s}),a();function l(){r.abort(),u.disconnect(),i.disconnect()}return{get visible(){return o.hidden?!1:c},disconnect:l}}var Z0=1400,Q0=537,Nn=0;function qa(t,e,o){let n=e;return queueMicrotask(()=>n?.onRenderStatus?.("unavailable",o)),{canvas:t,update(r){n&&(n=go(r,n))},play(){},replay(){},destroy(){n=void 0}}}function Ln(t,e={}){let o=go(e),n=o,r=!1,s=!1,c,a=!1,u;k();try{u=Fa(t,{onLost:L,onRestored:y})}catch(R){return qa(t,o,R)}if(!u)return qa(t,o);let{disconnect:i}=u,l=Ua(Nn/1e3);Nn=(Nn+Q0)%Z0;let f=Ga(t),d=za(u,{get destroyed(){return a},refresh:w,report:I}),p,h,m,g=!1;function A(){return a||g||p?.visible===!1}function E(){let{paused:R,state:M}=n.scene;return!R&&M.allowActions}function T(){h?.(),h=void 0,l.suspend(),f.stop()}function C(){c=void 0,T()}function N(R,M){a||R===m||(m=R,M!==void 0&&In(String(M)),o.onRenderStatus?.(R,M))}function I(R){let M=o.onMaterialError;M?queueMicrotask(()=>{a||M(R)}):In(String(R.cause))}function L(){g=!0,C(),N("lost")}function y(){g=!1,d.select(o.scene.material),w()}function S(){let{paused:R,follow:M}=o.scene;!R&&(M||d.contact)?f.start(d.contact):f.stop()}function w(){if(A())return C();if(!p?.visible||!d.drawable)return T();o.scene.paused&&l.suspend(),S(),h??=Ba(P)}function P(R){if(!t.isConnected||!p?.visible)return C();r=!0;try{F(R)}finally{r=!1,a?i():(s||n!==o)&&X()}}function F(R){let{scene:M}=o;M.paused&&T();let Y=f.read(M.follow&&M.state.follow),tt=d.contact,ht=c;c=void 0;let Q;try{let et=l.sample(o,R,Y?.gaze??null,ht);Q=d.draw(et,M,l.clock,Y?.contact??null)}catch(et){T(),N("error",et);return}Q==="lost"?L():Q==="loading"?T():Q==="ready"&&!a&&(tt!==d.contact&&S(),N("ready"))}function k(){let{size:R}=o.scene;t.style.width=`${R}px`,t.style.height=`${R}px`,Rn(t,R)}function K(R,M=!1){n=R,(M||!E())&&(c=void 0),s||=M,r||X()}function X(){let R=o.scene,M=s;o=n,s=!1;let{scene:Y}=o;!M&&m!=="error"&&Na(R,Y)||(M&&l.rewind(),Y.size!==R.size&&k(),d.select(Y.material,M),w())}function x(R){a||K(go(R,n))}function v(){a||K(n,!0)}function G(R,M){!A()&&E()&&(c={action:Ot(R,M),direction:M})}function H(){a||(a=!0,C(),p?.disconnect(),r||i())}try{p=Wa(t,{onResize(){Rn(t,o.scene.size)&&w()},onVisibilityChange:w}),d.select(o.scene.material),w()}catch(R){throw H(),R}return{canvas:t,update:x,replay:v,play:G,destroy:H}}var Xa="data:image/png;base64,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";var Ya="data:image/png;base64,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";var Va={hop:["speech.hop.1","speech.hop.2","speech.hop.3"],laugh:["speech.laugh.1","speech.laugh.2","speech.laugh.3"],wink:["speech.wink.1","speech.wink.2","speech.wink.3"],nod:["speech.nod.1","speech.nod.2","speech.nod.3"],tilt:["speech.tilt.1","speech.tilt.2","speech.tilt.3"],glance:["speech.glance.1","speech.glance.2","speech.glance.3"],peek:["speech.peek.1","speech.peek.2","speech.peek.3"],startle:["speech.startle.1","speech.startle.2","speech.startle.3"],stretch:["speech.stretch.1","speech.stretch.2","speech.stretch.3"]},Ka={short:["speech.drag.short.1","speech.drag.short.2","speech.drag.short.3"],long:["speech.drag.long.1","speech.drag.long.2","speech.drag.long.3"],left:["speech.drag.left.1","speech.drag.left.2","speech.drag.left.3"],right:["speech.drag.right.1","speech.drag.right.2","speech.drag.right.3"],up:["speech.drag.up.1","speech.drag.up.2","speech.drag.up.3"],down:["speech.drag.down.1","speech.drag.down.2","speech.drag.down.3"]};function On(t,e,o){let n=t[e]||0;return t[e]=n+1,o[n%o.length]}function ja(t,e){let o=Math.hypot(t,e);return o>=220?"long":o<56?"short":Math.abs(t)>=Math.abs(e)?t<0?"left":"right":e<0?"up":"down"}function $a(t,e,o){return t<e?e:t>o?o:t}function Za({petX:t,petY:e,petSize:o,viewportWidth:n,viewportHeight:r,width:s,contentHeight:c,edge:a=8,gap:u=10}){let i=Math.min(Math.max(160,c),Math.max(160,r-a*2)),l=$a(t+o/2-s/2,a,Math.max(a,n-s-a)),f=e-u-i;if(f>=a)return{left:l,top:f,width:s,maxHeight:i};let d=e+o+u;if(d+i<=r-a)return{left:l,top:d,width:s,maxHeight:i};let p=$a(e+o/2-i/2,a,Math.max(a,r-i-a)),h=t-u-s;if(h>=a)return{left:h,top:p,width:s,maxHeight:i};let m=t+o+u;if(m+s<=n-a)return{left:m,top:p,width:s,maxHeight:i};let g=e-a-u,A=r-a-(e+o+u);if(A>=g){let T=Math.max(120,Math.min(c,A));return{left:l,top:d,width:s,maxHeight:T}}let E=Math.max(120,Math.min(c,g));return{left:l,top:Math.max(a,e-u-E),width:s,maxHeight:E}}var B=D.createElement,Qa="awaBloubAlive",Bn="dsh-awa-bloub-alive:v1",bo="dsh-awa-bloub-pet:v1",kn=`${Bn}:appearance`,me=`${Bn}:position`,Pn=`${Bn}:welcome-seen`,St={appearance:`${bo}:appearance`,position:`${bo}:position`,timer:`${bo}:timer`,welcome:`${bo}:welcome-seen`},eu="api/awa-bloub-alive/events",pt=192,ge=6,ni=92,ou=276,nu=540,ru=236,su=28,au=6500,Ja=3200,Dn=3e3,Gn=jt.map(t=>t.id),Hn=Kt.map(t=>t.id),Un=["flat","plush","sticker","matrix"],ri=new Map(jt.map(t=>[t.id,t.color])),iu=new Map(Kt.map(t=>[t.id,{light:t.light,dark:t.dark}])),To={shape:"cloud",material:"sticker",color:"purple",colorTouched:!1},cu=new Set(["idle","listening","thinking","tool","waiting","success","error"]),lu=new Set(["read","edit","search","shell","web","media","agent","other"]),uu=new Set(["agent","tool","turn"]),fu=new Set(["reasoning","writing","planning"]),ti=["hop","laugh","wink","nod","tilt","glance","peek","startle","stretch"],du={listening:"nod",waiting:"tilt",success:"laugh",error:"startle"},pu={read:"glance",search:"glance",web:"glance",agent:"nod"},hu={"aria.pet":"Bloub 桌宠。拖动可以移动，点击会做动作，右键打开小衣橱；它的神态跟随 Agent 的真实工作状态变化。","aria.status":"Bloub 状态","aria.close":"关闭 Bloub 小衣橱","menu.title":"Bloub 小衣橱","section.shape":"造型","section.material":"材质","section.color":"配色","hint.plush":"按住 Alt 在表面拖动可以梳毛。","shape.circle":"圆形","shape.triangle":"三角形","shape.diamond":"菱形","shape.squircle":"圆角方","shape.capsule":"胶囊","shape.hexagon":"六边形","shape.pebble":"鹅卵石","shape.cloud":"云朵","shape.droplet":"水滴","shape.ghost":"幽灵","shape.spark":"火花","shape.pentagon":"五边形","shape.octopus":"章鱼","shape.flower":"花朵","material.flat":"扁平","material.plush":"毛绒","material.sticker":"全息贴纸","material.matrix":"LED 点阵","color.ink":"墨色","color.brown":"棕色","color.red":"红色","color.orange":"橙色","color.amber":"琥珀","color.green":"绿色","color.turquoise":"青绿","color.blue":"蓝色","color.purple":"紫色","color.pink":"粉色","color.gray":"灰色","button.resetPosition":"重置位置","status.idle":"待命中","status.listening":"在听","status.thinking":"思考中","status.writing":"输出回答","status.planning":"构思行动","status.waiting":"等你确认","status.success":"完成啦","status.error":"遇到问题","status.connecting":"连接中…","status.offline":"暂时离线","status.agents":"个任务","status.tool.read":"查看文件","status.tool.edit":"修改文件","status.tool.search":"检索文件","status.tool.shell":"运行命令","status.tool.web":"查阅网页","status.tool.media":"处理图像","status.tool.agent":"协作中","status.tool.other":"使用工具","speech.welcome":"嗨，我是 Bloub！我会跟着 Agent 的真实工作状态呼吸、思考、忙碌和庆祝。点我互动，右键我可以换造型。","speech.hop.1":"蹦一下，把好心情弹起来！","speech.hop.2":"嘿咻！我又充满电啦。","speech.hop.3":"跳一跳，陪你一起元气满满。","speech.laugh.1":"哈哈，被你逗开心啦！","speech.laugh.2":"嘿嘿，今天的快乐又多了一点。","speech.laugh.3":"笑一笑，灵感说不定就来了。","speech.wink.1":"收到你的信号啦，眨个眼回应你。","speech.wink.2":"偷偷告诉你：我一直都在。","speech.wink.3":"眨眼确认，今天也请多指教。","speech.nod.1":"嗯嗯，我在听，你继续说。","speech.nod.2":"点头表示同意，这个想法不错。","speech.nod.3":"收到啦，我记在心里了。","speech.tilt.1":"咦，这道题有点意思，让我歪头想想。","speech.tilt.2":"歪一下脑袋，换个角度看看你。","speech.tilt.3":"嗯？好像发现了什么好玩的。","speech.glance.1":"我去那边看一眼，马上回来。","speech.glance.2":"先瞄一眼旁边，确认没有漏掉什么。","speech.glance.3":"视线扫过去——嗯，那里一切正常。","speech.peek.1":"偷偷看一眼，你在忙什么呀？","speech.peek.2":"探个小脑袋，我就看看不说话。","speech.peek.3":"被我看到了吧，你在认真工作呢。","speech.startle.1":"哇！吓我一跳，发生什么啦？","speech.startle.2":"咦！这个转折有点突然。","speech.startle.3":"哎呀，我的眼睛都瞪大了！","speech.stretch.1":"伸个大懒腰，把肩膀放松一下。","speech.stretch.2":"呼——舒展一下，感觉真好。","speech.stretch.3":"来个长长的伸展，再陪你继续。","speech.drag.short.1":"轻轻挪一点，位置刚刚好。","speech.drag.short.2":"小步调整一下，这样更顺手。","speech.drag.short.3":"就挪一点点，我找到舒服的位置啦。","speech.drag.long.1":"大搬家完成！新位置已经记住啦。","speech.drag.long.2":"一口气挪了这么远，这里视野真不错！","speech.drag.long.3":"跨了一大步，这个新据点我喜欢。","speech.drag.left.1":"往左挪一点，陪你换个角度看屏幕。","speech.drag.left.2":"左边这个位置不错，我看得更清楚啦。","speech.drag.left.3":"向左靠靠，离你的思路近一点。","speech.drag.right.1":"往右一点，我在这儿安静陪你。","speech.drag.right.2":"右边视野很好，就待这儿啦。","speech.drag.right.3":"挪到右侧，继续给你加油。","speech.drag.up.1":"往上挪一点，离你的文字近一些。","speech.drag.up.2":"高处视野好，我在这里看着你。","speech.drag.up.3":"升到新位置，继续陪你专注。","speech.drag.down.1":"往下挪一点，给你留出更多空间。","speech.drag.down.2":"下面这个位置很舒服，就这儿吧。","speech.drag.down.3":"往下歇歇脚，我继续守在角落。","speech.positionReset":"已经回到右下角啦。","speech.agent.waiting":"我停在这儿，等你确认一下。","speech.agent.done":"搞定啦！","speech.agent.error":"咦，出了点问题。我看看怎么处理。"},mu={"aria.pet":"Bloub pet. Drag to move, click for a gesture, or right-click to open the palette; watch its expression follow real Agent activity.","aria.status":"Bloub status","aria.close":"Close Bloub palette","menu.title":"Bloub palette","section.shape":"Shape","section.material":"Finish","section.color":"Color","hint.plush":"Hold Alt and drag across the coat to brush.","shape.circle":"Circle","shape.triangle":"Triangle","shape.diamond":"Diamond","shape.squircle":"Squircle","shape.capsule":"Capsule","shape.hexagon":"Hexagon","shape.pebble":"Pebble","shape.cloud":"Cloud","shape.droplet":"Droplet","shape.ghost":"Ghost","shape.spark":"Spark","shape.pentagon":"Pentagon","shape.octopus":"Octopus","shape.flower":"Flower","material.flat":"Flat","material.plush":"Plush","material.sticker":"Holo sticker","material.matrix":"LED matrix","color.ink":"Ink","color.brown":"Brown","color.red":"Red","color.orange":"Orange","color.amber":"Amber","color.green":"Green","color.turquoise":"Turquoise","color.blue":"Blue","color.purple":"Purple","color.pink":"Pink","color.gray":"Gray","button.resetPosition":"Reset position","status.idle":"Ready","status.listening":"Listening","status.thinking":"Thinking","status.writing":"Writing","status.planning":"Planning","status.waiting":"Needs you","status.success":"Done","status.error":"Hit a snag","status.connecting":"Connecting…","status.offline":"Reconnecting…","status.agents":"active","status.tool.read":"Reading files","status.tool.edit":"Editing files","status.tool.search":"Searching files","status.tool.shell":"Running a command","status.tool.web":"Browsing the web","status.tool.media":"Working with media","status.tool.agent":"Coordinating","status.tool.other":"Using a tool","speech.welcome":"Hi, I'm Bloub! I breathe, think, busy myself, and celebrate along with real Agent activity. Click me to play, or right-click me to change my look.","speech.hop.1":"Boing! Bouncing my good mood back up.","speech.hop.2":"Heave-ho! Fully recharged again.","speech.hop.3":"A little hop to keep you company.","speech.laugh.1":"Haha, you made my day!","speech.laugh.2":"Hee hee, a little more joy today.","speech.laugh.3":"A good laugh might just bring the next idea.","speech.wink.1":"Signal received—here's a wink back.","speech.wink.2":"A tiny wink: I'm always here.","speech.wink.3":"Wink confirmed. Let's have a good day.","speech.nod.1":"Mm-hm, I'm listening—go on.","speech.nod.2":"Nodding along; that sounds like a good idea.","speech.nod.3":"Got it, I'll keep that in mind.","speech.tilt.1":"Ooh, that's interesting—let me tilt my head and think.","speech.tilt.2":"A little head tilt to see things from your angle.","speech.tilt.3":"Hm? I think I just noticed something fun.","speech.glance.1":"Let me glance over there—back in a moment.","speech.glance.2":"A quick peek to make sure nothing was missed.","speech.glance.3":"Scanning the side—yep, all clear over there.","speech.peek.1":"Just a little peek—what are you working on?","speech.peek.2":"Popping my head out; I'll just watch quietly.","speech.peek.3":"Caught you! You are concentrating so nicely.","speech.startle.1":"Whoa! You startled me—what happened?","speech.startle.2":"Oh! That took a sudden turn.","speech.startle.3":"Eek, my eyes went wide!","speech.stretch.1":"Big stretch—time to loosen those shoulders.","speech.stretch.2":"Phew, a good stretch feels wonderful.","speech.stretch.3":"A long little stretch before we carry on.","speech.drag.short.1":"Just a tiny nudge—this spot feels just right.","speech.drag.short.2":"A small adjustment makes it handier.","speech.drag.short.3":"A tiny move and I'm comfy again.","speech.drag.long.1":"Big move complete! I've saved the new spot.","speech.drag.long.2":"That was quite a journey—the view is great here!","speech.drag.long.3":"One giant leap, and I love this new base.","speech.drag.left.1":"Nudging left to give us a fresh angle.","speech.drag.left.2":"This left-hand spot is nice—I can see better.","speech.drag.left.3":"Leaning left to stay close to your ideas.","speech.drag.right.1":"A little to the right, quietly keeping you company.","speech.drag.right.2":"The right side has a lovely view—I'll stay here.","speech.drag.right.3":"Moving right to cheer you on from here.","speech.drag.up.1":"Moving up to be closer to your words.","speech.drag.up.2":"A higher view—I'll watch over you from here.","speech.drag.up.3":"Up to a new spot; let's stay focused together.","speech.drag.down.1":"Moving down to give you a little more room.","speech.drag.down.2":"This lower spot is comfy—I'll settle here.","speech.drag.down.3":"Down here I'll rest my feet and keep watch.","speech.positionReset":"Back in the bottom-right corner.","speech.agent.waiting":"I'll wait right here until you confirm.","speech.agent.done":"All done!","speech.agent.error":"Hm, something went wrong. Let me look into it."};function Ee(t){try{return window.localStorage.getItem(t)}catch{return null}}function si(t,e){try{return window.localStorage.setItem(t,e),!0}catch{return!1}}function Ut(t){try{window.localStorage.removeItem(t)}catch{}}function Co(t){let e=Ee(t);if(!e)return null;try{return JSON.parse(e)}catch{return null}}function Mn(t,e){return si(t,JSON.stringify(e))}function Eu(){let t=Co(kn)??Co(St.appearance);if(!t||typeof t!="object")return{...To};let e=Gn.includes(t.shape)?t.shape:To.shape,o=Un.includes(t.material)?t.material:To.material,n=Hn.includes(t.color)?t.color:ri.get(e)||To.color;return{shape:e,material:o,color:n,colorTouched:t.colorTouched===!0}}function gu(){let t=Co(me)??Co(St.position);return!t||typeof t!="object"?null:Number.isFinite(t.fx)&&Number.isFinite(t.fy)?{fx:lt(t.fx,0,1),fy:lt(t.fy,0,1)}:Number.isFinite(t.x)&&Number.isFinite(t.y)?ci(Wn(t.x,t.y)):null}function lt(t,e,o){return t<e?e:t>o?o:t}function ai(){return Math.max(ge,window.innerWidth-pt-ge)}function ii(){return Math.max(ge,window.innerHeight-pt-10)}function zn(){let t=ai(),e=ii();return{minX:ge,maxX:t,minY:Math.min(ni,e),maxY:e}}function Fn(){let t=ai(),e=ii();return{x:Math.round(lt(window.innerWidth-pt-20,ge,t)),y:Math.round(lt(window.innerHeight-pt-20,Math.min(ni,e),e))}}function Wn(t,e){let{minX:o,maxX:n,minY:r,maxY:s}=zn();return{x:Math.round(lt(t,o,n)),y:Math.round(lt(e,r,s))}}function ci(t,e){let{minX:o,maxX:n,minY:r,maxY:s}=zn();return{fx:n>o?lt((t.x-o)/(n-o),0,1):lt(e?e.fx:.5,0,1),fy:s>r?lt((t.y-r)/(s-r),0,1):lt(e?e.fy:.5,0,1)}}function ei(t){let{minX:e,maxX:o,minY:n,maxY:r}=zn();return Wn(e+(o-e)*t.fx,n+(r-n)*t.fy)}function oi(t,e,o){return Za({petX:t.x,petY:t.y,petSize:pt,viewportWidth:window.innerWidth,viewportHeight:window.innerHeight,width:e,contentHeight:o})}function Au(t){if(!t||typeof t!="object"||!cu.has(t.state))return null;let e=fu.has(t.thought)?t.thought:null,o=null;t.tool&&typeof t.tool=="object"&&typeof t.tool.name=="string"&&(o={name:t.tool.name.replace(/[^A-Za-z0-9_.:-]/g,"").slice(0,48)||"tool",category:lu.has(t.tool.category)?t.tool.category:"other"});let n=null;t.error&&typeof t.error=="object"&&(n={scope:uu.has(t.error.scope)?t.error.scope:"agent",code:typeof t.error.code=="string"?t.error.code.slice(0,48):"UNKNOWN"});let r=t.state,s=Number.isFinite(t.level)?lt(t.level,0,1):null;return{v:1,seq:Number.isFinite(t.seq)?t.seq:0,at:Number.isFinite(t.at)?t.at:Date.now(),state:r,thought:r==="thinking"?e:null,tool:r==="tool"?o:null,error:r==="error"?n:null,activeCount:Number.isFinite(t.activeCount)?Math.max(0,Math.floor(t.activeCount)):1,stateSince:Number.isFinite(t.stateSince)?t.stateSince:Date.now(),stateAgeMs:Number.isFinite(t.stateAgeMs)?Math.max(0,t.stateAgeMs):0,level:r==="thinking"&&e==="writing"&&s!==null?s:null}}function bu(){let[t,e]=(0,D.useState)(null),[o,n]=(0,D.useState)("connecting");return(0,D.useEffect)(()=>{let r=!1,s=null,c=null,a=0;function u(){if(r)return;let l=Math.min(1e4,1e3*2**Math.min(a,4));a+=1,s=setTimeout(i,l)}async function i(){if(!r){s=null,c=new AbortController;try{let l=await fetch(eu,{method:"GET",headers:{Accept:"text/event-stream"},credentials:"same-origin",cache:"no-store",signal:c.signal});if(!l.ok||!l.body)throw new Error("activity-stream-unavailable");let f=l.body.getReader(),d=new TextDecoder,p="",h=!0;for(;!r;){let{value:m,done:g}=await f.read();if(g)break;p=(p+d.decode(m,{stream:!0})).replace(/\r\n/g,`
`);let A;for(;(A=p.indexOf(`

`))!==-1;){let E=p.slice(0,A);p=p.slice(A+2);let T="";for(let I of E.split(`
`))I.startsWith("data:")&&(T+=I.slice(5).trimStart());if(!T)continue;let C;try{C=JSON.parse(T)}catch{continue}let N=Au(C);N&&(h&&(h=!1,a=0),e(N),n("live"))}p.length>131072&&(p="")}if(!r)throw new Error("activity-stream-ended")}catch(l){if(r||l&&l.name==="AbortError")return;e(null),n("offline")}finally{c=null}u()}}return i(),()=>{r=!0,c&&c.abort(),s&&clearTimeout(s)}},[]),{snapshot:t,connection:o}}function Tu(t,e){if(e!=="live"||!t)return{state:"idle",expression:"natural",level:void 0};switch(t.state){case"listening":return{state:"listen",expression:"natural",level:void 0};case"thinking":return t.thought==="writing"?{state:"speak",expression:"natural",level:t.level??0}:t.thought==="planning"?{state:"think",expression:"firm",level:void 0}:{state:"think",expression:"natural",level:void 0};case"tool":return{state:"work",expression:"focus",level:void 0};case"waiting":return{state:"listen",expression:"curious",level:void 0};case"success":return{state:"idle",expression:"smile",level:void 0};case"error":return{state:"idle",expression:"concern",level:void 0};default:return{state:"idle",expression:"natural",level:void 0}}}function Cu(t,e,o){if(o==="connecting")return{label:t("status.connecting"),tone:"connecting",toolName:""};if(o!=="live"||!e)return{label:t("status.offline"),tone:"offline",toolName:""};let n,r=e.state,s="";switch(e.state){case"listening":n=t("status.listening");break;case"thinking":r="thinking",n=e.thought==="writing"?t("status.writing"):e.thought==="planning"?t("status.planning"):t("status.thinking");break;case"tool":s=e.tool?.name||"",n=t(`status.tool.${e.tool?.category||"other"}`);break;case"waiting":n=t("status.waiting");break;case"success":n=t("status.success");break;case"error":n=t("status.error");break;default:r="idle",n=t("status.idle")}return e.activeCount>1&&(n=`${n} · ${e.activeCount} ${t("status.agents")}`),{label:n,tone:r,toolName:s}}var xu=`
  .awa-bloub-root {
    position: fixed;
    width: ${pt}px;
    height: ${pt}px;
    pointer-events: none;
    font-family: inherit;
    color: var(--dsw-alias-label-primary);
    -webkit-tap-highlight-color: transparent;
  }
  .awa-bloub-root *,
  .awa-bloub-root *::before,
  .awa-bloub-root *::after { box-sizing: border-box; }
  .awa-bloub-root button {
    font: inherit;
    -webkit-appearance: none;
    appearance: none;
  }
  .awa-bloub-canvas {
    position: absolute;
    inset: 0;
    display: block;
    width: ${pt}px;
    height: ${pt}px;
    pointer-events: auto;
    cursor: grab;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    border-radius: 50%;
    outline: none;
  }
  .awa-bloub-canvas.is-dragging { cursor: grabbing; }
  .awa-bloub-canvas:focus-visible {
    outline: 2px solid var(--dsw-alias-brand-primary);
    outline-offset: 3px;
  }
  .awa-bloub-fallback {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
    pointer-events: none;
    touch-action: none;
    border-radius: 50%;
    outline: none;
    user-select: none;
    -webkit-user-select: none;
  }
  .awa-bloub-fallback.is-interactive {
    pointer-events: auto;
    cursor: grab;
  }
  .awa-bloub-fallback.is-interactive.is-dragging { cursor: grabbing; }
  .awa-bloub-fallback.is-interactive:focus-visible {
    outline: 2px solid var(--dsw-alias-brand-primary);
    outline-offset: 3px;
  }
  .awa-bloub-status {
    position: absolute;
    left: 50%;
    bottom: -4px;
    transform: translateX(-50%);
    display: inline-flex;
    align-items: center;
    gap: 6px;
    max-width: calc(100vw - 16px);
    height: 26px;
    padding: 0 11px;
    border-radius: 999px;
    border: 1px solid var(--dsw-alias-border-l1);
    background: var(--dsw-alias-bg-layer-2);
    color: var(--dsw-alias-label-primary);
    font-size: 11.5px;
    line-height: 1;
    white-space: nowrap;
    pointer-events: none;
    box-shadow: 0 2px 8px color-mix(in srgb, var(--dsw-alias-label-primary) 10%, transparent);
  }
  .awa-bloub-status-dot {
    flex: none;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--dsw-alias-state-idle-primary);
  }
  .awa-bloub-status-label {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .awa-bloub-status.is-listening .awa-bloub-status-dot,
  .awa-bloub-status.is-thinking .awa-bloub-status-dot,
  .awa-bloub-status.is-tool .awa-bloub-status-dot {
    background: var(--dsw-alias-brand-primary);
    animation: awa-bloub-status-pulse 1.6s ease-in-out infinite;
  }
  .awa-bloub-status.is-waiting .awa-bloub-status-dot {
    background: var(--dsw-alias-state-warn-primary);
  }
  .awa-bloub-status.is-success .awa-bloub-status-dot {
    background: var(--dsw-alias-state-success-primary);
  }
  .awa-bloub-status.is-error .awa-bloub-status-dot {
    background: var(--dsw-alias-state-error-primary);
  }
  .awa-bloub-status.is-offline .awa-bloub-status-dot,
  .awa-bloub-status.is-connecting .awa-bloub-status-dot {
    background: transparent;
    box-shadow: inset 0 0 0 1.5px var(--dsw-alias-label-secondary);
  }
  .awa-bloub-status.is-connecting .awa-bloub-status-dot {
    animation: awa-bloub-status-pulse 1.2s ease-in-out infinite;
  }
  @keyframes awa-bloub-status-pulse {
    0%, 100% { opacity: 0.45; transform: scale(0.82); }
    50% { opacity: 1; transform: scale(1); }
  }

  .awa-bloub-bubble {
    position: fixed;
    width: max-content;
    padding: 8px 11px;
    border-radius: 14px;
    border: 1px solid var(--dsw-alias-border-l1);
    background: var(--dsw-alias-bg-layer-2);
    color: var(--dsw-alias-label-primary);
    font-size: 12px;
    line-height: 1.45;
    text-align: center;
    overflow-wrap: anywhere;
    pointer-events: none;
    transform: translate(-50%, -100%);
    animation: awa-bloub-bubble-in 0.18s ease-out;
  }
  .awa-bloub-bubble::after {
    content: "";
    position: absolute;
    left: 50%;
    bottom: -5px;
    width: 8px;
    height: 8px;
    transform: translateX(-50%) rotate(45deg);
    background: var(--dsw-alias-bg-layer-2);
    border-right: 1px solid var(--dsw-alias-border-l1);
    border-bottom: 1px solid var(--dsw-alias-border-l1);
  }
  @keyframes awa-bloub-bubble-in {
    from { opacity: 0; transform: translate(-50%, calc(-100% + 4px)); }
    to { opacity: 1; transform: translate(-50%, -100%); }
  }

  .awa-bloub-menu {
    position: fixed;
    max-height: calc(100vh - 16px);
    overflow-y: auto;
    padding: 12px;
    border-radius: 16px;
    border: 1px solid var(--dsw-alias-border-l1);
    background: var(--dsw-alias-bg-layer-2);
    color: var(--dsw-alias-label-primary);
    box-shadow: 0 10px 30px color-mix(in srgb, var(--dsw-alias-label-primary) 14%, transparent);
    pointer-events: auto;
    outline: none;
  }
  .awa-bloub-menu button:focus-visible {
    outline: 2px solid var(--dsw-alias-brand-primary);
    outline-offset: 2px;
  }
  .awa-bloub-menu-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 10px;
  }
  .awa-bloub-menu-title {
    font-size: 13px;
    font-weight: 650;
    letter-spacing: 0.01em;
  }
  .awa-bloub-icon-btn {
    position: relative;
    width: 24px;
    height: 24px;
    display: grid;
    place-items: center;
    padding: 0;
    border: 0;
    border-radius: 7px;
    background: transparent;
    color: var(--dsw-alias-label-secondary);
    cursor: pointer;
  }
  .awa-bloub-icon-btn:hover {
    background: var(--dsw-alias-bg-overlay);
    color: var(--dsw-alias-label-primary);
  }
  .awa-bloub-icon-btn::after {
    content: "";
    position: absolute;
    inset: -6px;
  }
  .awa-bloub-icon-btn svg { display: block; width: 14px; height: 14px; }
  .awa-bloub-section { margin-bottom: 10px; }
  .awa-bloub-section-title {
    margin: 0 0 5px;
    font-size: 12px;
    font-weight: 500;
    color: var(--dsw-alias-label-secondary);
  }
  .awa-bloub-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 6px;
  }
  .awa-bloub-grid.is-shapes { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .awa-bloub-hint {
    margin: 6px 0 0;
    font-size: 11px;
    line-height: 1.4;
    color: var(--dsw-alias-label-secondary);
  }
  .awa-bloub-option {
    min-width: 0;
    min-height: 30px;
    padding: 4px 6px;
    border: 1px solid var(--dsw-alias-border-l1);
    border-radius: 8px;
    background: transparent;
    color: var(--dsw-alias-label-primary);
    font-size: 11.5px;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    cursor: pointer;
  }
  .awa-bloub-option:hover { background: var(--dsw-alias-bg-overlay); }
  .awa-bloub-option[aria-pressed="true"] {
    border-color: var(--dsw-alias-brand-primary);
    background: var(--dsw-alias-bg-overlay);
    box-shadow: inset 0 0 0 1px var(--dsw-alias-brand-primary);
    font-weight: 650;
  }
  .awa-bloub-swatches {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding: 2px 0;
  }
  .awa-bloub-swatch {
    width: 28px;
    height: 28px;
    padding: 0;
    border-radius: 50%;
    border: 2px solid transparent;
    background-clip: padding-box;
    box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--dsw-alias-label-primary) 24%, transparent);
    cursor: pointer;
  }
  .awa-bloub-swatch:hover {
    box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--dsw-alias-label-primary) 32%, transparent), 0 0 0 2px var(--dsw-alias-bg-overlay);
  }
  .awa-bloub-swatch[aria-pressed="true"] {
    outline: 2px solid var(--dsw-alias-brand-primary);
    outline-offset: 2px;
  }
  .awa-bloub-footer {
    display: flex;
    justify-content: flex-end;
    margin-top: 12px;
  }
  .awa-bloub-ghost-btn {
    min-height: 30px;
    padding: 4px 12px;
    border: 1px solid var(--dsw-alias-border-l1);
    border-radius: 8px;
    background: transparent;
    color: var(--dsw-alias-label-secondary);
    font-size: 12px;
    white-space: nowrap;
    cursor: pointer;
  }
  .awa-bloub-ghost-btn:hover:not(:disabled) {
    background: var(--dsw-alias-bg-overlay);
    color: var(--dsw-alias-label-primary);
  }
  .awa-bloub-sr {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
    pointer-events: none;
  }
  @media (prefers-reduced-motion: reduce) {
    .awa-bloub-bubble { animation: none; }
    .awa-bloub-status-dot { animation: none !important; }
  }
`;function vu(){return B("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round","aria-hidden":!0,focusable:!1},B("path",{d:"M6 6l12 12M18 6l-12 12"}))}function yu({t,theme:e}){let{snapshot:o,connection:n}=bu(),r=n==="live"&&o!==null,[s,c]=(0,D.useState)(Eu),[a,u]=(0,D.useState)(null),[i,l]=(0,D.useState)(!1),[f,d]=(0,D.useState)(!1),[p,h]=(0,D.useState)(null),[m,g]=(0,D.useState)(void 0),A=(0,D.useRef)(null);if(A.current===null){let b=gu();A.current=b?{value:ei(b),anchor:b}:{value:Fn(),anchor:null}}let[E,T]=(0,D.useState)(A.current.value),C=(0,D.useRef)(null),N=(0,D.useRef)(null),I=(0,D.useRef)(null),L=(0,D.useRef)(null),y=(0,D.useRef)(null),S=(0,D.useRef)(E),w=(0,D.useRef)(A.current.anchor),P=(0,D.useRef)(null),F=(0,D.useRef)(null),k=(0,D.useRef)(!1),K=(0,D.useRef)(0),X=(0,D.useRef)({}),x=(0,D.useRef)({}),v=(0,D.useRef)(null),G=(0,D.useRef)(!1);S.current=E;let H=(0,D.useCallback)(()=>{F.current&&(clearTimeout(F.current),F.current=null),h(null)},[]),R=(0,D.useCallback)((b,_)=>{F.current&&clearTimeout(F.current),h({key:b}),F.current=setTimeout(()=>{F.current=null,h(null)},_)},[]),M=(0,D.useCallback)(()=>{Ee(Pn)||si(Pn,"1")},[]),Y=(0,D.useCallback)((b,_)=>{b&&y.current?.play(b,_)},[]);function tt(){M();let b=ti[K.current%ti.length];K.current+=1,Y(b);let _=On(X.current,b,Va[b]);R(_,Ja)}let ht=Tu(o,n),Q=Cu(t,o,n),et=e==="dark"?"dark":"light",_t=s.material==="plush"?{type:"plush",brush:f}:s.material;function mt(){let b=($,ot)=>{g($),($==="error"||$==="unavailable")&&!G.current&&(G.current=!0,console.warn("dsh-awa-bloub-alive: Bloub WebGL renderer unavailable",ot))},_=$=>{G.current||(G.current=!0,console.warn("dsh-awa-bloub-alive: Bloub material fell back to flat",$?.phase))};return{shape:s.shape,color:s.color,material:_t,expression:ht.expression,state:ht.state,level:ht.level,size:pt,theme:et,view:"auto",follow:!0,paused:!1,onRenderStatus:b,onMaterialError:_}}(0,D.useLayoutEffect)(()=>{let b=C.current;if(b)return y.current=Ln(b,mt()),()=>{y.current?.destroy(),y.current=null}},[]),(0,D.useLayoutEffect)(()=>{y.current?.update(mt())}),(0,D.useEffect)(()=>{function b(ot){ot.key==="Alt"&&d(!0)}function _(ot){ot.key==="Alt"&&d(!1)}function $(){d(!1)}return window.addEventListener("keydown",b),window.addEventListener("keyup",_),window.addEventListener("blur",$),()=>{window.removeEventListener("keydown",b),window.removeEventListener("keyup",_),window.removeEventListener("blur",$)}},[]),(0,D.useEffect)(()=>{Ee(Pn)||R("speech.welcome",au)},[R]),(0,D.useEffect)(()=>{Mn(kn,s)},[s]),(0,D.useEffect)(()=>{w.current&&Mn(me,w.current)},[]),(0,D.useEffect)(()=>{Ee(kn)!==null&&Ut(St.appearance),Ee(me)!==null&&Ut(St.position),Ut(St.timer),Ut(St.welcome)},[]),(0,D.useEffect)(()=>()=>{F.current&&(clearTimeout(F.current),F.current=null)},[]),(0,D.useEffect)(()=>{if(!r){v.current=null;return}let b=v.current,_=o.state;if(v.current=_,b===null||b===_)return;let $=du[_]||(_==="tool"?pu[o.tool?.category]:void 0);Y($),_==="success"?R("speech.agent.done",Dn):_==="error"?R("speech.agent.error",Dn):_==="waiting"&&R("speech.agent.waiting",Dn+400)},[r,o,Y,R]),(0,D.useEffect)(()=>{function b(){if(u(null),P.current)return;let _=w.current?ei(w.current):Fn();S.current=_,T(_)}return window.addEventListener("resize",b),()=>window.removeEventListener("resize",b)},[]),(0,D.useEffect)(()=>{let b=a!==null;b&&!k.current&&requestAnimationFrame(()=>{L.current&&L.current.focus({preventScroll:!0})}),k.current=b},[a]),(0,D.useLayoutEffect)(()=>{if(!a||!L.current)return;let b=L.current.scrollHeight,_=oi(S.current,a.width,b);(_.left!==a.left||_.top!==a.top||_.width!==a.width||_.maxHeight!==a.maxHeight)&&u(_)}),(0,D.useEffect)(()=>{if(!a)return;function b($){let ot=I.current;ot&&$.target&&ot.contains($.target)||xt(!1)}function _($){$.key==="Escape"&&($.preventDefault(),xt(!0))}return document.addEventListener("pointerdown",b,!0),window.addEventListener("keydown",_),()=>{document.removeEventListener("pointerdown",b,!0),window.removeEventListener("keydown",_)}},[a]);function Bt(){M(),H();let b=Math.min(ou,Math.max(200,window.innerWidth-16));u(oi(S.current,b,nu))}function Ae(){let b=zt?N.current:C.current;if(b)try{b.focus({preventScroll:!0})}catch{}}function xt(b){u(null),b&&requestAnimationFrame(Ae)}function xo(b){Gn.includes(b)&&c(_=>({..._,shape:b,color:_.colorTouched?_.color:ri.get(b)||_.color}))}function vo(b){Un.includes(b)&&c(_=>({..._,material:b}))}function li(b){Hn.includes(b)&&c(_=>({..._,color:b,colorTouched:!0}))}function yo(){let b=S.current,_=ci(b,w.current);w.current=_,Mn(me,_)}function ui(){Ut(me),Ut(St.position),w.current=null;let b=Fn();S.current=b,T(b),xt(!1),R("speech.positionReset",2200)}function fi(b){if(b.altKey){d(!0);return}if(b.button!==void 0&&b.button!==0)return;M(),a&&xt(!1),H();let _=b.currentTarget;try{_.focus({preventScroll:!0})}catch{}try{_.setPointerCapture(b.pointerId)}catch{}P.current={pointerId:b.pointerId,startX:b.clientX,startY:b.clientY,originX:S.current.x,originY:S.current.y,moved:!1},l(!0),b.preventDefault()}function di(b){let _=P.current;if(!_||_.pointerId!==b.pointerId)return;let $=b.clientX-_.startX,ot=b.clientY-_.startY;if(!_.moved&&Math.hypot($,ot)>4&&(_.moved=!0),!_.moved)return;let Wt=Wn(_.originX+$,_.originY+ot);S.current=Wt,T(Wt),b.preventDefault()}function pi(b){let _=P.current;if(!(!_||_.pointerId!==b.pointerId)){P.current=null;try{b.currentTarget.releasePointerCapture(b.pointerId)}catch{}if(l(!1),_.moved){yo();let $=S.current,ot=$.x-_.originX,Wt=$.y-_.originY;if(Math.hypot(ot,Wt)>14){let Yn=ja(ot,Wt),yi=On(x.current,Yn,Ka[Yn]);R(yi,Ja+400)}}else tt();b.preventDefault()}}function hi(b){let _=P.current;if(!(!_||_.pointerId!==b.pointerId)){P.current=null,l(!1),_.moved&&yo();try{b.currentTarget.releasePointerCapture(b.pointerId)}catch{}}}function mi(b){let _=P.current;!_||_.pointerId!==b.pointerId||(P.current=null,l(!1),_.moved&&yo())}function Ei(b){if(b.key==="ContextMenu"||b.shiftKey&&b.key==="F10"){b.preventDefault(),Bt();return}if(b.key==="Enter"||b.key===" "||b.key==="Spacebar"){if(b.repeat)return;b.preventDefault(),tt()}}function gi(b){b.preventDefault(),Bt()}function Ai(){return B("div",{className:"awa-bloub-section"},B("div",{className:"awa-bloub-section-title"},t("section.shape")),B("div",{className:"awa-bloub-grid is-shapes",role:"group","aria-label":t("section.shape")},Gn.map(b=>B("button",{key:b,type:"button",className:"awa-bloub-option","aria-pressed":s.shape===b,onClick:()=>xo(b)},t(`shape.${b}`)))))}function bi(){return B("div",{className:"awa-bloub-section"},B("div",{className:"awa-bloub-section-title"},t("section.material")),B("div",{className:"awa-bloub-grid",role:"group","aria-label":t("section.material")},Un.map(b=>B("button",{key:b,type:"button",className:"awa-bloub-option","aria-pressed":s.material===b,onClick:()=>vo(b)},t(`material.${b}`)))),s.material==="plush"?B("p",{className:"awa-bloub-hint"},t("hint.plush")):null)}function Ti(){return B("div",{className:"awa-bloub-section"},B("div",{className:"awa-bloub-section-title"},t("section.color")),B("div",{className:"awa-bloub-swatches",role:"group","aria-label":t("section.color")},Hn.map(b=>{let _=iu.get(b);return B("button",{key:b,type:"button",className:"awa-bloub-swatch",style:{backgroundColor:_?_[et]:"transparent"},"aria-label":t(`color.${b}`),"aria-pressed":s.color===b,title:t(`color.${b}`),onClick:()=>li(b)})})))}function Ci(){return a?B("div",{id:"awa-bloub-palette",className:"awa-bloub-menu",ref:L,role:"dialog","aria-label":t("menu.title"),tabIndex:-1,style:{left:a.left,top:a.top,width:a.width,maxHeight:a.maxHeight}},B("div",{className:"awa-bloub-menu-head"},B("span",{className:"awa-bloub-menu-title"},t("menu.title")),B("button",{type:"button",className:"awa-bloub-icon-btn","aria-label":t("aria.close"),title:t("aria.close"),onClick:()=>xt(!0)},B(vu))),Ai(),bi(),Ti(),B("div",{className:"awa-bloub-footer"},B("button",{type:"button",className:"awa-bloub-ghost-btn",onClick:ui},t("button.resetPosition")))):null}let xi=m!=="ready",zt=m==="unavailable"||m==="error"||m==="lost",be=Math.min(ru,Math.max(96,window.innerWidth-16)),vi=p?lt(E.x+pt/2,8+be/2,Math.max(8+be/2,window.innerWidth-8-be/2)):0,qn=Q.toolName?`${Q.label} · ${Q.toolName}`:Q.label,Xn={role:"button",tabIndex:0,"aria-label":`${t("aria.pet")} ${t("aria.status")}: ${Q.label}`,"aria-haspopup":"dialog","aria-expanded":a!==null,"aria-controls":a?"awa-bloub-palette":void 0,onPointerDown:fi,onPointerMove:di,onPointerUp:pi,onPointerCancel:hi,onLostPointerCapture:mi,onKeyDown:Ei,onContextMenu:gi};return B(D.Fragment,null,B("style",{key:"awa-bloub-style"},xu),B("div",{className:"awa-bloub-root",ref:I,style:{left:E.x,top:E.y}},B("img",{ref:N,className:`awa-bloub-fallback${zt?" is-interactive":""}${i?" is-dragging":""}`,src:et==="dark"?Xa:Ya,alt:"",draggable:!1,"aria-hidden":zt?void 0:!0,style:{display:xi?"block":"none"},...zt?Xn:{}}),B("canvas",{ref:C,className:`awa-bloub-canvas${i?" is-dragging":""}`,...Xn,style:zt?{visibility:"hidden"}:void 0}),p?B("div",{className:"awa-bloub-bubble","aria-hidden":!0,style:{left:vi,top:E.y+su,maxWidth:be}},t(p.key)):null,B("div",{className:`awa-bloub-status is-${Q.tone}`,role:"status","aria-live":"polite","aria-atomic":"true","aria-label":`${t("aria.status")}: ${qn}`,title:qn},B("span",{className:"awa-bloub-status-dot","aria-hidden":!0}),B("span",{className:"awa-bloub-status-label"},Q.label)),a?Ci():null,B("div",{className:"awa-bloub-sr",role:"status","aria-live":"polite","aria-atomic":"true"},p?t(p.key):"")))}function _u(t){let e=s=>s,o=new Set;t.effect(()=>t.locale.register(Qa,{en:mu,zh:hu}),"dsh-awa-bloub-alive: dictionaries"),e=t.locale.bind(Qa);function n(){let s=t.get("theme");return(s&&typeof s.getTheme=="function"?s.getTheme():void 0)?.active?.colorScheme==="dark"?"dark":"light"}t.on("theme/change",()=>{for(let s of o)s()});function r(){let[,s]=(0,D.useState)(0);return(0,D.useEffect)(()=>{let c=()=>s(u=>u+1),a=t.locale.subscribe(c);return o.add(c),()=>{a(),o.delete(c)}},[]),B(yu,{t:e,theme:n()})}t.slots.inject("shell.overlay",()=>t.slots.register({name:"shell.overlay",id:"awa-bloub-alive",order:1e3,label:()=>e("aria.pet")},r))}var Iu=["slots","locale"];

    return module.exports;
  },
});
