// La escena: el cielo, el sol, la luz ambiente, la niebla, las sombras, la cámara y el acabado (brillo, viñeta, color).
// Cada plano crea la suya con escena({...}); el motor la dibuja en cada fotograma.
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { azar, mezcla3 } from "./util.js";

export const ANCHO = 1080, ALTO = 1920;
let renderer = null, actual = null;

export function motor(canvas, { calidad = "final" } = {}) {
  if (renderer) return renderer;
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(1);
  renderer.setSize(ANCHO, ALTO, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.calidad = calidad;
  return renderer;
}
export const escenaActual = () => actual;

// Cielos listos. arriba/horizonte/abajo: el degradado; sol: dirección y color; ambiente: luz del cielo y del suelo.
export const CIELOS = {
  dia:      { arriba: "#3d8fe0", horizonte: "#bfe3ff", abajo: "#d9eefc", sol: [0.45, 0.8, 0.35], colorSol: "#fff4e0", fuerzaSol: 2.6, cieloLuz: "#cfe8ff", sueloLuz: "#6b8f4e", ambiente: 1.1, niebla: "#cfe6f7", nubes: 1, exposicion: 1.0 },
  tarde:    { arriba: "#3a5fb0", horizonte: "#ffb27a", abajo: "#ffd0a0", sol: [-0.6, 0.35, 0.45], colorSol: "#ffbf80", fuerzaSol: 2.8, cieloLuz: "#ffd2b0", sueloLuz: "#7a5a4a", ambiente: 0.9, niebla: "#f5c2a0", nubes: 0.8, exposicion: 1.0 },
  atardecer:{ arriba: "#2a2f6a", horizonte: "#ff7a4a", abajo: "#ff9a60", sol: [-0.7, 0.18, 0.4], colorSol: "#ff8a50", fuerzaSol: 2.4, cieloLuz: "#ff9a80", sueloLuz: "#5a3a4a", ambiente: 0.75, niebla: "#e88a70", nubes: 0.7, exposicion: 1.0 },
  amanecer: { arriba: "#6a8fd0", horizonte: "#ffd6b0", abajo: "#fff0d8", sol: [0.7, 0.25, -0.3], colorSol: "#ffd0a0", fuerzaSol: 2.2, cieloLuz: "#ffe2c8", sueloLuz: "#6a7a5a", ambiente: 0.95, niebla: "#f2dccb", nubes: 0.6, exposicion: 1.0 },
  nublado:  { arriba: "#7d8a99", horizonte: "#c9d0d6", abajo: "#d5d9dd", sol: [0.3, 0.85, 0.3], colorSol: "#eef2f5", fuerzaSol: 1.2, cieloLuz: "#d5dde5", sueloLuz: "#66705a", ambiente: 1.4, niebla: "#c0c8cf", nubes: 1.5, exposicion: 1.0 },
  noche:    { arriba: "#050a1c", horizonte: "#1a2a4f", abajo: "#14203a", sol: [-0.3, 0.75, 0.4], colorSol: "#9db8ff", fuerzaSol: 0.55, cieloLuz: "#3a4f8a", sueloLuz: "#151a24", ambiente: 0.55, niebla: "#111a30", nubes: 0.25, estrellas: 1, luna: 1, exposicion: 1.15 },
  rojo:     { arriba: "#12040a", horizonte: "#6a1a1c", abajo: "#3a1014", sol: [0.2, 0.5, -0.6], colorSol: "#ff6a4a", fuerzaSol: 1.0, cieloLuz: "#7a2a2a", sueloLuz: "#201010", ambiente: 0.6, niebla: "#3a1418", nubes: 0.4, exposicion: 1.1 },
  tormenta: { arriba: "#20242c", horizonte: "#4a525e", abajo: "#3a4048", sol: [0.2, 0.9, 0.2], colorSol: "#b8c4d0", fuerzaSol: 0.8, cieloLuz: "#5a6470", sueloLuz: "#202428", ambiente: 0.9, niebla: "#3a4048", nubes: 1.6, exposicion: 1.0 },
  interior: { arriba: "#2a2d33", horizonte: "#3a3d44", abajo: "#2a2d33", sol: [0.4, 0.9, 0.3], colorSol: "#fff2e0", fuerzaSol: 1.4, cieloLuz: "#f2ece0", sueloLuz: "#5a4a3a", ambiente: 1.0, niebla: "#2a2d33", nubes: 0, exposicion: 1.0 },
  espacio:  { arriba: "#000005", horizonte: "#05051a", abajo: "#000005", sol: [0.6, 0.4, 0.5], colorSol: "#ffffff", fuerzaSol: 2.5, cieloLuz: "#30304a", sueloLuz: "#000000", ambiente: 0.3, niebla: "#000005", nubes: 0, estrellas: 2, exposicion: 1.0 },
};

const VS = `varying vec3 vP; void main(){ vP = (modelMatrix * vec4(position,1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;
const FS = `uniform vec3 arriba; uniform vec3 horizonte; uniform vec3 abajo; uniform vec3 solDir; uniform vec3 solColor; uniform float solTam; varying vec3 vP;
void main(){ vec3 d = normalize(vP - cameraPosition); float h = d.y;
 vec3 c = h > 0.0 ? mix(horizonte, arriba, pow(clamp(h,0.0,1.0), 0.55)) : mix(horizonte, abajo, clamp(-h*4.0,0.0,1.0));
 float s = max(dot(d, normalize(solDir)), 0.0); c += solColor * (pow(s, 900.0/solTam) * 1.6 + pow(s, 12.0) * 0.18);
 gl_FragColor = vec4(c, 1.0); }`;

// o: { cielo (nombre de CIELOS u objeto), niebla: [cerca, lejos] | false, sombras (true), sol (dirección), fov (50),
//      fondo (color liso en vez de cielo), exposicion, post: { bloom, umbral, radio, vineta, grano, saturacion, contraste, tinte, calidez } }
export function escena(o = {}) {
  const cfg = typeof o.cielo === "object" ? o.cielo : (CIELOS[o.cielo || "dia"] || CIELOS.dia);
  const scene = new THREE.Scene();
  const camara = new THREE.PerspectiveCamera(o.fov ?? 50, ANCHO / ALTO, o.cerca ?? 0.1, o.lejos ?? 4000);
  camara.position.set(0, 6, 20);
  const E = { scene, camara, cfg, raiz: new THREE.Group(), animadores: [], post: { bloom: 0.35, umbral: 0.82, radio: 0.5, vineta: 0.3, grano: 0.025, saturacion: 1.08, contraste: 1.04, tinte: null, calidez: 0, ...(o.post || {}) } };
  scene.add(E.raiz);
  if (o.fondo) scene.background = new THREE.Color(o.fondo);
  else {
    const sky = new THREE.Mesh(new THREE.SphereGeometry(3000, 32, 16), new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { arriba: { value: new THREE.Color(cfg.arriba) }, horizonte: { value: new THREE.Color(cfg.horizonte) }, abajo: { value: new THREE.Color(cfg.abajo) }, solDir: { value: new THREE.Vector3(...(o.sol || cfg.sol)) }, solColor: { value: new THREE.Color(cfg.colorSol) }, solTam: { value: cfg.luna ? 0.6 : 1 } } }));
    sky.renderOrder = -10; sky.frustumCulled = false; scene.add(sky); E.cielo = sky;
    sky.onBeforeRender = (r, s, cam) => sky.position.copy(cam.position);
  }
  if (o.niebla !== false) scene.fog = new THREE.Fog(cfg.niebla, (o.niebla || [120, 900])[0], (o.niebla || [120, 900])[1]);
  // luces
  E.hemi = new THREE.HemisphereLight(cfg.cieloLuz, cfg.sueloLuz, cfg.ambiente);
  scene.add(E.hemi);
  const sol = new THREE.DirectionalLight(cfg.colorSol, cfg.fuerzaSol);
  E.solDir = new THREE.Vector3(...(o.sol || cfg.sol)).normalize();
  sol.castShadow = o.sombras !== false;
  const mapa = renderer?.calidad === "borrador" ? 1024 : 2048;
  sol.shadow.mapSize.set(mapa, mapa);
  sol.shadow.bias = -0.0004; sol.shadow.normalBias = 0.04; sol.shadow.radius = 3;
  scene.add(sol); scene.add(sol.target);
  E.sol = sol;
  Object.assign(E, { sombraEn, mira, pon, cieloA, anima });
  E.sombraEn([0, 0, 0], o.radioSombra ?? 40);
  if (cfg.estrellas) estrellas(scene, cfg.estrellas);
  E.exposicion = o.exposicion ?? cfg.exposicion ?? 1;
  actual = E;
  return E;
}

// Dónde caen las sombras nítidas: un cuadrado de lado 2·radio alrededor de centro (lo que se ve de cerca).
function sombraEn(centro, radio = 40) {
  const s = this.sol, c = new THREE.Vector3(...centro);
  s.target.position.copy(c);
  s.position.copy(c).addScaledVector(this.solDir, radio * 3);
  const cam = s.shadow.camera; cam.left = -radio; cam.right = radio; cam.top = radio; cam.bottom = -radio; cam.near = 0.5; cam.far = radio * 7;
  cam.updateProjectionMatrix();
}
function estrellas(scene, n) {
  const r = azar(77), pos = [];
  for (let i = 0; i < 1400 * n; i++) { const a = r() * Math.PI * 2, y = 0.08 + r() * 0.92, R = 2800, h = Math.sqrt(1 - y * y); pos.push(Math.cos(a) * h * R, y * R, Math.sin(a) * h * R); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  const p = new THREE.Points(g, new THREE.PointsMaterial({ color: "#ffffff", size: 2.2, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.85, depthWrite: false }));
  p.renderOrder = -9; p.frustumCulled = false; scene.add(p);
  p.onBeforeRender = (rr, s, cam) => p.position.copy(cam.position);
}

// Cámara: posición, a dónde mira y (opcional) el ángulo de visión y el giro.
function mira(pos, objetivo, { fov, giro = 0 } = {}) {
  const c = this.camara;
  c.position.set(...pos);
  c.up.set(Math.sin(giro), Math.cos(giro), 0);
  c.lookAt(...objetivo);
  if (fov && fov !== c.fov) { c.fov = fov; c.updateProjectionMatrix(); }
  return c;
}
// Añadir a la escena (un objeto o varios).
function pon(...objs) { for (const x of objs.flat()) if (x) this.raiz.add(x.objeto || x); return objs[0]; }
// Mezcla dos cielos (u: 0 → a, 1 → b) en vivo: para anochecer o el cielo rojo que llega.
function cieloA(b, u) {
  const a = this.cfg, B = typeof b === "string" ? CIELOS[b] : b, col = (x, y) => new THREE.Color(x).lerp(new THREE.Color(y), u);
  if (this.cielo) { const U = this.cielo.material.uniforms; U.arriba.value.copy(col(a.arriba, B.arriba)); U.horizonte.value.copy(col(a.horizonte, B.horizonte)); U.abajo.value.copy(col(a.abajo, B.abajo)); U.solColor.value.copy(col(a.colorSol, B.colorSol)); }
  if (this.scene.fog) this.scene.fog.color.copy(col(a.niebla, B.niebla));
  this.hemi.color.copy(col(a.cieloLuz, B.cieloLuz)); this.hemi.groundColor.copy(col(a.sueloLuz, B.sueloLuz)); this.hemi.intensity = a.ambiente + (B.ambiente - a.ambiente) * u;
  this.sol.color.copy(col(a.colorSol, B.colorSol)); this.sol.intensity = a.fuerzaSol + (B.fuerzaSol - a.fuerzaSol) * u;
}
// Algo que se mueve solo con el tiempo (árboles con brisa, agua, autos...): f(t) se llama en cada fotograma.
function anima(f) { this.animadores.push(f); return f; }
// ── el acabado (post): brillo en lo luminoso, viñeta, grano, saturación, contraste, tinte ───────────────
const Grado = {
  uniforms: { tDiffuse: { value: null }, vineta: { value: 0.3 }, grano: { value: 0.02 }, sat: { value: 1.08 }, con: { value: 1.04 }, tinte: { value: new THREE.Vector4(0, 0, 0, 0) }, calidez: { value: 0 }, t: { value: 0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform float vineta, grano, sat, con, calidez, t; uniform vec4 tinte; varying vec2 vUv;
  float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + t*17.0) * 43758.5453); }
  void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 col = c.rgb;
    float l = dot(col, vec3(0.299,0.587,0.114)); col = mix(vec3(l), col, sat); col = (col - 0.5) * con + 0.5;
    col += vec3(0.04, 0.01, -0.03) * calidez; col = mix(col, tinte.rgb, tinte.a);
    vec2 q = vUv - 0.5; q.x *= 0.5625; float v = smoothstep(0.75, 0.2, length(q) * (1.0 + vineta)); col *= mix(1.0, v, vineta);
    col += (h(vUv * vec2(1080.0,1920.0)) - 0.5) * grano;
    gl_FragColor = vec4(col, c.a); }`,
};
let composer = null, pases = null;
export function dibujar(E, t) {
  for (const f of E.animadores) f(t);
  renderer.toneMappingExposure = E.exposicion;
  if (!composer) {
    const rt = new THREE.WebGLRenderTarget(ANCHO, ALTO, { type: THREE.HalfFloatType, samples: renderer.calidad === "borrador" ? 0 : 4 });
    composer = new EffectComposer(renderer, rt);
    composer.setPixelRatio(1); composer.setSize(ANCHO, ALTO);
    const rp = new RenderPass(E.scene, E.camara);
    const bloom = new UnrealBloomPass(new THREE.Vector2(ANCHO / 2, ALTO / 2), 0.35, 0.5, 0.82);
    const out = new OutputPass();
    const grado = new ShaderPass(Grado);
    composer.addPass(rp); composer.addPass(bloom); composer.addPass(out); composer.addPass(grado);
    pases = { rp, bloom, grado };
  }
  pases.rp.scene = E.scene; pases.rp.camera = E.camara;
  const P = E.post;
  pases.bloom.enabled = P.bloom > 0; pases.bloom.strength = P.bloom; pases.bloom.threshold = P.umbral; pases.bloom.radius = P.radio;
  const U = pases.grado.uniforms;
  U.vineta.value = P.vineta; U.grano.value = P.grano; U.sat.value = P.saturacion; U.con.value = P.contraste; U.calidez.value = P.calidez; U.t.value = t % 10;
  if (P.tinte) { const c = new THREE.Color(P.tinte[0]); U.tinte.value.set(c.r, c.g, c.b, P.tinte[1]); } else U.tinte.value.set(0, 0, 0, 0);
  composer.render();
}
// Libera todo lo de una escena (al pasar al siguiente plano).
export function soltar(E) {
  E.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
  renderer.renderLists.dispose();
  if (actual === E) actual = null;
}
