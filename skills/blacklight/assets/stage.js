// stage.js: the clock, the camera, the halo of the paint and the capture hook.
import * as T from './three.js';
import { world } from './glow.js';
export const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
export const ramp = (t, start, dur) => Math.min(1, Math.max(0, (t - start) / dur));
/** 0 -> 1 with a small overshoot */
export const pop = (t, start, dur = 0.45) => { const k = ramp(t, start, dur), u = k - 1; return k <= 0 ? 0 : 1 + 2.4 * u * u * u + 1.4 * u * u; };
export const mix = (a, b, k) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * k) : a + (b - a) * k;
/** 0, going up and down for ever. every: seconds of each swing */
export const sway = (t, every = 2, late = 0) => Math.sin((t / every + late) * Math.PI * 2);

/** act(t, studio) moves the pieces. studio.shot = {at, to, lens} is the camera, studio.halo is the light round the paint, 0 to 2. poses: pictures per second */
export async function run({ act, dur = 8, poses = 24, sounds = [] }) {
  const Q = new URLSearchParams(location.search), [w, h] = (Q.get('size') || (Q.has('capture') ? '1080x1920' : '540x960')).split('x').map(Number), r = new T.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.setSize(w, h, false); document.body.appendChild(r.domElement); r.toneMapping = T.NoToneMapping;
  const cam = new T.PerspectiveCamera(34, w / h, 0.5, 80), sun = new T.DirectionalLight('#cfd8ff', 2.1); sun.position.set(-5, 8, 9); const side = new T.DirectionalLight('#7a4dff', 0.8); side.position.set(8, -1, 4); world.add(sun, side, new T.AmbientLight('#8fa0ff', 0.22));
  const RT = new T.WebGLRenderTarget(w, h, { samples: 4, type: T.HalfFloatType }), sm = [0, 1].map(() => new T.WebGLRenderTarget(w >> 2, h >> 2, { type: T.HalfFloatType })), eye = new T.Camera(), quad = new T.Mesh(new T.PlaneGeometry(2, 2)), sc = new T.Scene(); sc.add(quad); quad.frustumCulled = false; const V = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', blur = new T.ShaderMaterial({ depthTest: false, uniforms: { c: { value: null }, d: { value: new T.Vector2() } }, vertexShader: V, fragmentShader: 'varying vec2 u;uniform sampler2D c;uniform vec2 d;void main(){vec3 s=vec3(0.);float W=0.;for(int i=-9;i<=9;i++){float w=exp(-float(i*i)/32.);s+=w*min(texture2D(c,u+d*float(i)*1.6).rgb,vec3(2.));W+=w;}gl_FragColor=vec4(s/W,1.);}' }), last = new T.ShaderMaterial({ depthTest: false, uniforms: { c: { value: RT.texture }, b: { value: sm[0].texture }, k: { value: 1 } }, vertexShader: V, fragmentShader: 'varying vec2 u;uniform sampler2D c,b;uniform float k;void main(){vec3 v=texture2D(c,u).rgb+texture2D(b,u).rgb*.5*k;v=pow(clamp(v,0.,1.),vec3(1./2.2));v+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)-.5)*.022;v+=vec3(.012,.004,.03);gl_FragColor=vec4(v,1.);}' });
  const pass = (m, to) => { quad.material = m; r.setRenderTarget(to); r.render(sc, eye); }, studio = { shot: { at: [0, 0.4, 17], to: [0, 0, 0], lens: 34 }, halo: 1 };
  let t = 0, pose = -1, drawn = -2; const step = () => { const n = Math.floor(t * poses + 1e-4); if (n === pose) return 0; pose = n; return 1; };
  const draw = () => { if (drawn === pose) return; drawn = pose; act(pose / poses, studio); const s = studio.shot; cam.fov = s.lens; cam.position.set(...s.at); cam.lookAt(...s.to); cam.updateProjectionMatrix(); r.setRenderTarget(RT); r.render(world, cam); blur.uniforms.c.value = RT.texture; blur.uniforms.d.value.set(4 / w, 0); pass(blur, sm[1]); blur.uniforms.c.value = sm[1].texture; blur.uniforms.d.value.set(0, 4 / h); pass(blur, sm[0]); last.uniforms.k.value = studio.halo; pass(last, null); };
  const restart = () => { t = 0; pose = -1; drawn = -2; step(); }; restart(); draw(); window.__stage = { dur, poses, sounds, restart, advance: (x) => { t += x; return step(); }, paint: draw }; window.__ready = 1;
  if (!Q.has('capture')) { let p = 0; const loop = (now) => { t += Math.min(0.1, (now - (p || now)) / 1000); p = now; if (t > dur) restart(); step(); draw(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
}
