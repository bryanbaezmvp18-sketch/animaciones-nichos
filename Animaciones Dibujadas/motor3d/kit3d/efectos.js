// Efectos: partículas deterministas (polvo, chispas, confeti, humo, lluvia, nieve, hojas, brillos), rayos de luz,
// un haz/aura alrededor de algo y un destello. Todo depende solo de t: el mismo fotograma sale igual siempre.
import * as THREE from "three";
import { azar } from "./util.js";

function puntosTex() {
  const c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d");
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.4, "rgba(255,255,255,0.6)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
let TEX = null;

const TIPOS = {
  polvo:   { n: 160, color: "#fff2d8", tam: 0.15, vel: [0, 0.15, 0], dispersa: 0.25, vida: 6, opacidad: 0.5, aditivo: false },
  chispas: { n: 220, color: "#ffcf5a", tam: 0.18, vel: [0, 5, 0], dispersa: 4, vida: 1.2, gravedad: -9, opacidad: 1, aditivo: true },
  confeti: { n: 320, colores: ["#e8473b", "#f2c94c", "#3f7fd6", "#4caf50", "#f28db2", "#8e5bd6"], tam: 0.28, vel: [0, -1.6, 0], dispersa: 1.2, vida: 5, opacidad: 1, cuadrado: true },
  humo:    { n: 90, color: "#bfc4ca", tam: 2.6, vel: [0.3, 1.4, 0], dispersa: 0.4, vida: 4, opacidad: 0.35, crece: 2.5 },
  lluvia:  { n: 1600, color: "#cfe3ff", tam: 0.12, vel: [0.4, -26, 0], dispersa: 0.5, vida: 1.2, opacidad: 0.55 },
  nieve:   { n: 900, color: "#ffffff", tam: 0.22, vel: [0.3, -1.6, 0], dispersa: 0.6, vida: 12, opacidad: 0.9 },
  hojas:   { n: 80, colores: ["#e8853d", "#d1453b", "#f2c94c", "#6abf4b"], tam: 0.35, vel: [1.2, -1.0, 0], dispersa: 0.8, vida: 9, opacidad: 1, cuadrado: true },
  brillos: { n: 120, color: "#fff6c0", tam: 0.3, vel: [0, 0.6, 0], dispersa: 0.4, vida: 3, opacidad: 1, aditivo: true, titila: true },
  magia:   { n: 200, colores: ["#b388ff", "#7cc4f2", "#ffffff"], tam: 0.25, vel: [0, 1.2, 0], dispersa: 1.0, vida: 2.5, opacidad: 1, aditivo: true, titila: true, gira: 2 },
};

// particulas(E, tipo, { centro, caja: [ancho, alto, fondo], n, color, tam, inicio (s), fin, semilla })
// Devuelve el objeto; se mueve solo (se registra en E.anima).
export function particulas(E, tipo = "polvo", o = {}) {
  const T = { ...TIPOS[tipo], ...o }, r = azar(o.semilla ?? 5), n = T.n;
  const [cx, cy, cz] = o.centro ?? [0, 2, 0], [bw, bh, bd] = o.caja ?? [20, 8, 20];
  const base = new Float32Array(n * 3), vel = new Float32Array(n * 3), fase = new Float32Array(n), col = new Float32Array(n * 3), pos = new Float32Array(n * 3);
  const c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    base[i * 3] = cx + (r() - 0.5) * bw; base[i * 3 + 1] = cy + (r() - 0.5) * bh; base[i * 3 + 2] = cz + (r() - 0.5) * bd;
    for (let k = 0; k < 3; k++) vel[i * 3 + k] = T.vel[k] + (r() - 0.5) * 2 * T.dispersa;
    fase[i] = r();
    c.set(T.colores ? T.colores[Math.floor(r() * T.colores.length)] : T.color); col.set([c.r, c.g, c.b], i * 3);
  }
  const ge = new THREE.BufferGeometry();
  ge.setAttribute("position", new THREE.BufferAttribute(pos, 3)); ge.setAttribute("color", new THREE.BufferAttribute(col, 3));
  TEX ||= puntosTex();
  const m = new THREE.PointsMaterial({ size: T.tam, map: T.cuadrado ? null : TEX, vertexColors: true, transparent: true, opacity: T.opacidad, depthWrite: false, blending: T.aditivo ? THREE.AdditiveBlending : THREE.NormalBlending, sizeAttenuation: true });
  const p = new THREE.Points(ge, m); p.frustumCulled = false;
  const ini = o.inicio ?? -1e9, fin = o.fin ?? 1e9;
  E.anima((t) => {
    p.visible = t >= ini && t <= fin + T.vida;
    if (!p.visible) return;
    const tt = t - (o.inicio ?? 0);
    for (let i = 0; i < n; i++) {
      const vida = T.vida, edad = ((tt / vida + fase[i]) % 1 + 1) % 1 * vida;
      const nacio = o.inicio != null ? tt - edad >= 0 && tt - edad <= fin - ini : true;
      const g = T.gravedad ?? 0;
      let x = base[i * 3] + vel[i * 3] * edad, y = base[i * 3 + 1] + vel[i * 3 + 1] * edad + 0.5 * g * edad * edad, z = base[i * 3 + 2] + vel[i * 3 + 2] * edad;
      if (T.gira) { const a = edad * T.gira + fase[i] * 6.28; x += Math.cos(a) * 0.6; z += Math.sin(a) * 0.6; }
      if (tipo === "lluvia" || tipo === "nieve" || tipo === "confeti" || tipo === "hojas") { y = cy + bh / 2 - (((-(vel[i * 3 + 1]) * (tt + fase[i] * vida)) % bh) + bh) % bh; x = base[i * 3] + Math.sin(tt + fase[i] * 9) * 0.6 + vel[i * 3] * ((tt + fase[i] * vida) % vida); }
      if (!nacio) y = -9999;
      pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
    }
    ge.attributes.position.needsUpdate = true;
    if (T.titila) m.opacity = T.opacidad * (0.75 + 0.25 * Math.sin(t * 9));
  });
  E.pon(p);
  return p;
}

// Una ráfaga que sale de un punto en un instante (explosión de chispas o confeti). o: { en (s), centro, n, color, fuerza }
export function rafaga(E, o = {}) {
  const r = azar(o.semilla ?? 8), n = o.n ?? 160, [cx, cy, cz] = o.centro ?? [0, 2, 0], f = o.fuerza ?? 8, en = o.en ?? 0, dura = o.dura ?? 1.6;
  const dir = new Float32Array(n * 3), pos = new Float32Array(n * 3), col = new Float32Array(n * 3), c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const u = r() * 2 - 1, a = r() * Math.PI * 2, s = Math.sqrt(1 - u * u), v = f * (0.4 + r() * 0.6);
    dir.set([Math.cos(a) * s * v, Math.abs(u) * v + f * 0.3, Math.sin(a) * s * v], i * 3);
    c.set(o.colores ? o.colores[i % o.colores.length] : o.color ?? "#ffd25a"); col.set([c.r, c.g, c.b], i * 3);
  }
  const ge = new THREE.BufferGeometry(); ge.setAttribute("position", new THREE.BufferAttribute(pos, 3)); ge.setAttribute("color", new THREE.BufferAttribute(col, 3));
  TEX ||= puntosTex();
  const m = new THREE.PointsMaterial({ size: o.tam ?? 0.35, map: TEX, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const p = new THREE.Points(ge, m); p.frustumCulled = false;
  E.anima((t) => {
    const e = t - en; p.visible = e >= 0 && e <= dura; if (!p.visible) return;
    for (let i = 0; i < n; i++) { pos[i * 3] = cx + dir[i * 3] * e; pos[i * 3 + 1] = cy + dir[i * 3 + 1] * e - 4.9 * e * e; pos[i * 3 + 2] = cz + dir[i * 3 + 2] * e; }
    ge.attributes.position.needsUpdate = true; m.opacity = 1 - e / dura;
  });
  E.pon(p);
  return p;
}

// Haz de luz vertical (aparición, teletransporte, algo mágico). Devuelve el objeto: cambia .material.opacity o .visible.
export function haz(E, o = {}) {
  const m = new THREE.MeshBasicMaterial({ color: o.color ?? "#fff2b0", transparent: true, opacity: o.opacidad ?? 0.35, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const h = new THREE.Mesh(new THREE.CylinderGeometry(o.radio ?? 1.5, (o.radio ?? 1.5) * 1.3, o.alto ?? 40, 24, 1, true), m);
  const [x, y, z] = o.centro ?? [0, 0, 0]; h.position.set(x, y + (o.alto ?? 40) / 2, z);
  E.pon(h); return h;
}
// Aura que brilla alrededor de algo (esfera aditiva que late). g.latir(t)
export function aura(E, o = {}) {
  const m = new THREE.MeshBasicMaterial({ color: o.color ?? "#ffd25a", transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const a = new THREE.Mesh(new THREE.SphereGeometry(o.radio ?? 2, 24, 16), m); a.position.set(...(o.centro ?? [0, 2, 0]));
  a.latir = (t) => { const s = 1 + 0.08 * Math.sin(t * 5); a.scale.setScalar(s); m.opacity = (o.opacidad ?? 0.25) * (0.8 + 0.2 * Math.sin(t * 5)); };
  E.pon(a); return a;
}
// Luz puntual que se puede animar (linterna, fuego, pantalla). Devuelve la luz.
export function luz(E, o = {}) {
  const l = new THREE.PointLight(o.color ?? "#ffd28a", o.fuerza ?? 20, o.alcance ?? 18, 2);
  l.position.set(...(o.pos ?? [0, 4, 0])); if (o.sombra) { l.castShadow = true; l.shadow.mapSize.set(512, 512); l.shadow.bias = -0.002; }
  E.pon(l); return l;
}
// Foco (spot) que apunta a algo: escenarios, linternas, faros. Devuelve la luz (mueve .target.position).
export function foco(E, o = {}) {
  const l = new THREE.SpotLight(o.color ?? "#ffffff", o.fuerza ?? 80, o.alcance ?? 60, o.angulo ?? 0.35, o.suave ?? 0.5, 1.5);
  l.position.set(...(o.pos ?? [0, 20, 10])); l.target.position.set(...(o.mira ?? [0, 0, 0]));
  if (o.sombra ?? true) { l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.bias = -0.0008; }
  E.pon(l); E.pon(l.target); return l;
}
