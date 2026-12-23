// Personajes de bloques estilo Roblox (R6): cabeza redondeada con cara dibujada, torso, brazos y piernas que se
// articulan. Ropa por partes (camisa, pantalón, zapatos, pelo, sombrero, detalles del torso).
//
//   const p = personaje(E, ROPAS.protagonista);
//   p.poner({ pos: [0,0,0], rumbo: 0, pose: poseAnda(t*9), cara: "feliz", parpadeo: parpadeo(t, 3), boca: 0 });
//
// Mide 5,2 de alto (los pies en y=0). Mira hacia +z con rumbo 0. Unidades: 1 ≈ medio «stud» de Roblox.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mat } from "./materiales.js";
import { tex, texCara } from "./texturas.js";

const G = {};
const caja = (w, h, d, r = 0.08) => { const k = [w, h, d, r].join(); return G[k] ||= new RoundedBoxGeometry(w, h, d, 2, r); };
const pieza = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };

// ── ropa ──────────────────────────────────────────────────────────────────────────────────────────
// piel, camisa, mangas (color de los brazos; por defecto la piel si es camiseta), pantalon, zapatos, pelo: { estilo, color },
// sombrero: { tipo, color }, detalle: "sudadera" | "traje" | "camisa" | "uniforme" | "vestido" | "bata" | "overol" | "chaleco" |
// "playera" | "rayas" | función (g, w, h) que dibuja el frente del torso; accesorio: "mochila" | "lentes" | "corona" | "audifonos"
export const ROPAS = {
  protagonista: { piel: "#f2c9a0", camisa: "#2f6fd6", mangas: "#2f6fd6", pantalon: "#23262d", zapatos: "#f4f4f4", pelo: { estilo: "corto", color: "#6b4226" }, detalle: "sudadera" },
  madre:        { piel: "#f2c9a0", camisa: "#d8c3a0", mangas: "#d8c3a0", pantalon: "#5a4a3a", zapatos: "#3a2a20", pelo: { estilo: "largo", color: "#5a3520" }, detalle: "chaleco" },
  padre:        { piel: "#e8b88a", camisa: "#4f7f4a", mangas: "#4f7f4a", pantalon: "#3a3f4a", zapatos: "#2a2a2a", pelo: { estilo: "corto", color: "#2a1d14" }, detalle: "camisa" },
  alcalde:      { piel: "#e8b88a", camisa: "#1d1f26", mangas: "#1d1f26", pantalon: "#1d1f26", zapatos: "#111111", pelo: { estilo: "canoso", color: "#9a9a9a" }, detalle: "traje", corbata: "#c0262b" },
  guardia:      { piel: "#d9a77a", camisa: "#1b1c22", mangas: "#1b1c22", pantalon: "#1b1c22", zapatos: "#0d0d0d", pelo: { estilo: "corto", color: "#1a1a1a" }, sombrero: { tipo: "casco", color: "#1b1c22" }, detalle: "uniforme" },
  policia:      { piel: "#c8915e", camisa: "#1f3f7a", mangas: "#1f3f7a", pantalon: "#1a2440", zapatos: "#111", pelo: { estilo: "corto", color: "#1a1a1a" }, sombrero: { tipo: "gorra-policia", color: "#1a2440" }, detalle: "uniforme" },
  medico:       { piel: "#f2c9a0", camisa: "#f4f6f8", mangas: "#f4f6f8", pantalon: "#7fb6c8", zapatos: "#f4f4f4", pelo: { estilo: "corto", color: "#3a2a1a" }, detalle: "bata" },
  obrero:       { piel: "#c8915e", camisa: "#f28c1e", mangas: "#c8915e", pantalon: "#3a4f7a", zapatos: "#5a3a20", pelo: { estilo: "corto", color: "#1a1a1a" }, sombrero: { tipo: "casco-obra", color: "#f2c94c" }, detalle: "chaleco" },
  nina:         { piel: "#ffe0c2", camisa: "#f28db2", mangas: "#ffe0c2", pantalon: "#f28db2", zapatos: "#ffffff", pelo: { estilo: "coletas", color: "#a0522d" }, detalle: "vestido" },
  nino:         { piel: "#e8b88a", camisa: "#e8473b", mangas: "#e8b88a", pantalon: "#3a5fa8", zapatos: "#2a2a2a", pelo: { estilo: "corto", color: "#2a1d14" }, detalle: "playera" },
  abuela:       { piel: "#f2c9a0", camisa: "#8e5bd6", mangas: "#8e5bd6", pantalon: "#5a4a6a", zapatos: "#3a2a20", pelo: { estilo: "chongo", color: "#d8d8d8" }, detalle: "chaleco", accesorio: "lentes" },
  rico:         { piel: "#f2c9a0", camisa: "#f2f2f2", mangas: "#2a2a35", pantalon: "#2a2a35", zapatos: "#111", pelo: { estilo: "peinado", color: "#d9b25a" }, detalle: "traje", corbata: "#d4a017" },
  rica:         { piel: "#ffe0c2", camisa: "#c2185b", mangas: "#c2185b", pantalon: "#c2185b", zapatos: "#f2c94c", pelo: { estilo: "largo", color: "#f2d27a" }, detalle: "vestido", accesorio: "collar" },
  comun:        { piel: "#d9a77a", camisa: "#4caf50", mangas: "#d9a77a", pantalon: "#3a5fa8", zapatos: "#f4f4f4", pelo: { estilo: "corto", color: "#3a2a1a" }, detalle: "playera" },
  comun2:       { piel: "#f2c9a0", camisa: "#f2c94c", mangas: "#f2c94c", pantalon: "#5a5f6a", zapatos: "#2a2a2a", pelo: { estilo: "cola", color: "#2a1d14" }, detalle: "rayas" },
  pobre:        { piel: "#c8915e", camisa: "#8a7a60", mangas: "#c8915e", pantalon: "#5a4a3a", zapatos: "#4a3a2a", pelo: { estilo: "despeinado", color: "#2a1d14" }, detalle: "remiendo" },
  deportista:   { piel: "#7a4f32", camisa: "#e8473b", mangas: "#7a4f32", pantalon: "#f4f4f4", zapatos: "#e8473b", pelo: { estilo: "rapado", color: "#111" }, detalle: "numero", numero: "10" },
  chef:         { piel: "#f2c9a0", camisa: "#f4f4f4", mangas: "#f4f4f4", pantalon: "#2a2a2a", zapatos: "#2a2a2a", pelo: { estilo: "corto", color: "#5a3a20" }, sombrero: { tipo: "chef", color: "#ffffff" }, detalle: "bata" },
  noob:         { piel: "#f5cd30", camisa: "#0d69ac", mangas: "#f5cd30", pantalon: "#a4bd47", zapatos: "#a4bd47", pelo: { estilo: "calvo" }, detalle: null },
  bebe:         { piel: "#ffe0c2", camisa: "#9ed0f2", mangas: "#9ed0f2", pantalon: "#9ed0f2", zapatos: "#9ed0f2", pelo: { estilo: "calvo" }, detalle: null },
};
// Mezcla rápida de gente para multitudes.
export const ROPAS_GENTE = ["comun", "comun2", "padre", "madre", "nino", "nina", "abuela", "obrero", "medico", "rico", "rica", "pobre", "deportista", "chef"];

const detalles = {
  sudadera: (g, w, h, R) => { g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = 6; g.beginPath(); g.moveTo(w * 0.3, 0); g.quadraticCurveTo(w / 2, h * 0.28, w * 0.7, 0); g.stroke(); g.strokeStyle = "#f4f4f4"; g.lineWidth = 5; g.beginPath(); g.moveTo(w * 0.42, h * 0.1); g.lineTo(w * 0.42, h * 0.35); g.moveTo(w * 0.58, h * 0.1); g.lineTo(w * 0.58, h * 0.35); g.stroke(); g.fillStyle = "rgba(0,0,0,0.18)"; g.beginPath(); g.roundRect(w * 0.22, h * 0.62, w * 0.56, h * 0.26, 10); g.fill(); },
  traje: (g, w, h, R) => { g.fillStyle = "#f4f4f4"; g.beginPath(); g.moveTo(w * 0.32, 0); g.lineTo(w / 2, h * 0.55); g.lineTo(w * 0.68, 0); g.fill(); g.fillStyle = R.corbata || "#c0262b"; g.beginPath(); g.moveTo(w * 0.46, h * 0.04); g.lineTo(w * 0.54, h * 0.04); g.lineTo(w * 0.56, h * 0.48); g.lineTo(w / 2, h * 0.56); g.lineTo(w * 0.44, h * 0.48); g.fill(); g.fillStyle = "rgba(255,255,255,0.5)"; for (const y of [0.66, 0.8]) { g.beginPath(); g.arc(w * 0.5, h * y, 5, 0, 7); g.fill(); } },
  camisa: (g, w, h) => { g.fillStyle = "rgba(255,255,255,0.85)"; g.beginPath(); g.moveTo(w * 0.36, 0); g.lineTo(w / 2, h * 0.14); g.lineTo(w * 0.64, 0); g.fill(); g.fillStyle = "rgba(0,0,0,0.3)"; for (let y = 0.25; y < 0.95; y += 0.15) { g.beginPath(); g.arc(w / 2, h * y, 4, 0, 7); g.fill(); } g.fillRect(w / 2 - 1, h * 0.14, 2, h); },
  uniforme: (g, w, h) => { g.fillStyle = "#c0262b"; g.fillRect(0, h * 0.42, w, h * 0.06); g.fillStyle = "#d4a017"; g.beginPath(); g.moveTo(w * 0.25, h * 0.2); g.lineTo(w * 0.33, h * 0.14); g.lineTo(w * 0.41, h * 0.2); g.lineTo(w * 0.33, h * 0.3); g.fill(); g.fillStyle = "rgba(0,0,0,0.4)"; g.fillRect(0, h * 0.86, w, h * 0.1); g.fillStyle = "#d4a017"; g.fillRect(w * 0.45, h * 0.86, w * 0.1, h * 0.1); },
  vestido: (g, w, h) => { g.fillStyle = "rgba(255,255,255,0.35)"; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(w * (0.2 + (i % 3) * 0.3), h * (0.45 + Math.floor(i / 3) * 0.3), 7, 0, 7); g.fill(); } g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(0, h * 0.38, w, h * 0.05); },
  bata: (g, w, h) => { g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(w / 2 - 2, h * 0.15, 4, h); g.fillStyle = "#7fb6c8"; g.beginPath(); g.moveTo(w * 0.38, 0); g.lineTo(w / 2, h * 0.3); g.lineTo(w * 0.62, 0); g.fill(); g.fillStyle = "#3a6fd6"; g.fillRect(w * 0.18, h * 0.3, w * 0.16, h * 0.04); },
  chaleco: (g, w, h) => { g.fillStyle = "rgba(0,0,0,0.22)"; g.fillRect(w * 0.28, 0, w * 0.44, h); g.fillStyle = "rgba(255,255,255,0.7)"; g.fillRect(w * 0.08, h * 0.55, w * 0.84, h * 0.06); },
  overol: (g, w, h) => { g.fillStyle = "#3a5fa8"; g.fillRect(w * 0.2, h * 0.35, w * 0.6, h * 0.65); g.fillRect(w * 0.2, 0, w * 0.1, h * 0.4); g.fillRect(w * 0.7, 0, w * 0.1, h * 0.4); },
  playera: (g, w, h) => { g.fillStyle = "rgba(255,255,255,0.8)"; g.beginPath(); g.arc(w / 2, h * 0.45, w * 0.13, 0, 7); g.fill(); g.fillStyle = "rgba(0,0,0,0.2)"; g.beginPath(); g.moveTo(w * 0.38, 0); g.quadraticCurveTo(w / 2, h * 0.12, w * 0.62, 0); g.fill(); },
  rayas: (g, w, h) => { g.fillStyle = "rgba(255,255,255,0.55)"; for (let y = 0.1; y < 1; y += 0.22) g.fillRect(0, h * y, w, h * 0.09); },
  remiendo: (g, w, h) => { g.fillStyle = "#6a5a40"; g.fillRect(w * 0.15, h * 0.55, w * 0.22, w * 0.22); g.strokeStyle = "rgba(0,0,0,0.4)"; g.setLineDash([5, 4]); g.lineWidth = 2; g.strokeRect(w * 0.15, h * 0.55, w * 0.22, w * 0.22); g.fillStyle = "#9a8a6a"; g.fillRect(w * 0.6, h * 0.2, w * 0.18, w * 0.14); },
  numero: (g, w, h, R) => { g.fillStyle = "#fff"; g.font = `bold ${h * 0.5}px Arial`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(R.numero || "1", w / 2, h * 0.55); },
};

function texTorso(R) {
  const d = typeof R.detalle === "function" ? R.detalle : detalles[R.detalle];
  return tex(JSON.stringify(["torso", R.camisa, R.detalle?.toString?.().slice(0, 40), R.corbata, R.numero]), 256, 256, (g, w, h) => {
    g.fillStyle = R.camisa; g.fillRect(0, 0, w, h);
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(255,255,255,0.06)"); gr.addColorStop(1, "rgba(0,0,0,0.1)"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    if (d) d(g, w, h, R);
  });
}

function pelo(cab, R) {
  const P = R.pelo || {}, m = mat(P.color || "#3a2a1a", { rugoso: 0.9 }), e = P.estilo || "corto";
  const add = (w, h, d, x, y, z, r = 0.12) => cab.add(pieza(caja(w, h, d, r), m, x, y, z));
  if (e === "calvo") return;
  if (e === "rapado") { add(1.32, 0.18, 1.32, 0, 0.68, 0, 0.08); return; }
  add(1.34, 0.34, 1.34, 0, 0.62, 0);                                       // casquete
  if (e === "corto" || e === "peinado" || e === "despeinado" || e === "canoso") {
    add(1.34, 0.7, 0.3, 0, 0.3, -0.55); add(0.22, 0.5, 1.1, -0.6, 0.38, -0.1); add(0.22, 0.5, 1.1, 0.6, 0.38, -0.1);
    if (e === "peinado") add(1.0, 0.24, 0.5, 0.15, 0.86, 0.3);
    if (e === "despeinado") for (let i = 0; i < 5; i++) add(0.3, 0.3, 0.3, -0.5 + i * 0.25, 0.86 + (i % 2) * 0.08, 0.1 * (i % 3));
    if (e === "corto") add(1.1, 0.22, 0.3, 0.1, 0.5, 0.56);                // flequillo
  } else if (e === "largo" || e === "coletas" || e === "cola" || e === "chongo") {
    add(1.38, 0.36, 0.3, 0, 0.5, 0.56); add(0.24, 1.4, 1.2, -0.62, -0.05, -0.1); add(0.24, 1.4, 1.2, 0.62, -0.05, -0.1);
    if (e === "largo") add(1.36, 1.9, 0.34, 0, -0.25, -0.58);
    if (e === "cola") { add(1.36, 0.8, 0.3, 0, 0.25, -0.58); add(0.42, 1.2, 0.42, 0, -0.2, -0.85); }
    if (e === "chongo") { add(1.36, 0.8, 0.3, 0, 0.25, -0.58); add(0.7, 0.6, 0.6, 0, 0.75, -0.5, 0.25); }
    if (e === "coletas") for (const s of [-1, 1]) add(0.4, 0.9, 0.4, s * 0.85, 0.1, -0.2, 0.18);
  }
}
function sombrero(cab, R) {
  const S = R.sombrero; if (!S) return;
  const m = mat(S.color || "#222", { rugoso: 0.6 });
  const add = (w, h, d, x, y, z, mm = m, r = 0.1) => cab.add(pieza(caja(w, h, d, r), mm, x, y, z));
  if (S.tipo === "casco") { add(1.45, 0.6, 1.45, 0, 0.62, 0); add(1.5, 0.12, 0.4, 0, 0.36, 0.62); add(1.47, 0.1, 1.47, 0, 0.45, 0, mat("#c0262b")); }
  else if (S.tipo === "gorra" || S.tipo === "gorra-policia") { add(1.4, 0.42, 1.4, 0, 0.78, 0); add(1.2, 0.08, 0.6, 0, 0.6, 0.85); if (S.tipo === "gorra-policia") add(0.3, 0.3, 0.05, 0, 0.85, 0.71, mat("#d4a017", { metal: 0.6, rugoso: 0.3 })); }
  else if (S.tipo === "casco-obra") { add(1.45, 0.55, 1.45, 0, 0.78, 0, m, 0.25); add(1.7, 0.08, 1.7, 0, 0.55, 0.05); }
  else if (S.tipo === "chef") { add(1.3, 0.3, 1.3, 0, 0.7, 0); add(1.5, 0.9, 1.5, 0, 1.25, 0, m, 0.4); }
  else if (S.tipo === "corona") { const o = mat("#f2c94c", { metal: 0.8, rugoso: 0.25, emite: 0.15 }); add(1.3, 0.4, 1.3, 0, 0.85, 0, o); for (let i = 0; i < 4; i++) add(0.25, 0.35, 0.25, -0.5 + i * 0.33, 1.15, 0.55, o, 0.05); }
  else if (S.tipo === "sombrero") { add(2.0, 0.08, 2.0, 0, 0.62, 0); add(1.3, 0.6, 1.3, 0, 0.95, 0); }
  else if (S.tipo === "gorro") { add(1.42, 0.7, 1.42, 0, 0.78, 0, m, 0.3); add(0.4, 0.4, 0.4, 0, 1.25, 0, mat("#ffffff"), 0.18); }
}

export function personaje(E, ropa = ROPAS.comun, o = {}) {
  const R = { ...(typeof ropa === "string" ? ROPAS[ropa] : ropa) };
  const raiz = new THREE.Group(), cuerpo = new THREE.Group();
  raiz.add(cuerpo);
  const mPiel = mat(R.piel, { rugoso: 0.55 }), mCamisa = mat(R.camisa, { rugoso: 0.85 }), mMangas = mat(R.mangas || R.piel, { rugoso: 0.85 }),
    mPant = mat(R.pantalon, { rugoso: 0.85 }), mZap = mat(R.zapatos || "#222", { rugoso: 0.6 });
  // piernas (pivote en la cadera, y = 2)
  const piernas = [-0.5, 0.5].map((x) => {
    const g = new THREE.Group(); g.position.set(x, 2, 0);
    g.add(pieza(caja(0.98, 1.75, 0.98, 0.1), mPant, 0, -0.875, 0));
    g.add(pieza(caja(1.0, 0.3, 1.04, 0.1), mZap, 0, -1.85, 0.02));
    cuerpo.add(g); return g;
  });
  // tronco (pivote en la cadera): torso, brazos y cabeza
  const tronco = new THREE.Group(); tronco.position.y = 2; cuerpo.add(tronco);
  const frente = new THREE.MeshStandardMaterial({ map: texTorso(R), roughness: 0.85 });
  const torso = pieza(caja(2, 2, 1, 0.1), [mCamisa, mCamisa, mCamisa, mCamisa, frente, mCamisa], 0, 1, 0);
  tronco.add(torso);
  const brazos = [-1.5, 1.5].map((x) => {
    const g = new THREE.Group(); g.position.set(x, 1.82, 0);
    g.add(pieza(caja(0.98, 1.3, 0.98, 0.1), mMangas, 0, -0.5, 0));
    g.add(pieza(caja(0.96, 0.7, 0.96, 0.12), mPiel, 0, -1.5, 0));
    tronco.add(g); return g;
  });
  // cabeza (pivote en el cuello)
  const cab = new THREE.Group(); cab.position.y = 2.0; tronco.add(cab);
  cab.add(pieza(new THREE.CylinderGeometry(0.32, 0.32, 0.2, 12), mPiel, 0, 0.08, 0));
  const craneo = pieza(caja(1.25, 1.2, 1.25, 0.28), mPiel, 0, 0.72, 0); cab.add(craneo);
  const caraMat = new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  const cara = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), caraMat); cara.position.set(0, 0.72, 0.631); cab.add(cara);
  const encima = new THREE.Group(); encima.position.y = 0.72; cab.add(encima); // el centro de la cabeza: pelo y sombreros
  pelo(encima, R); sombrero(encima, R);
  if (R.accesorio === "lentes") { const m = mat("#222"); cab.add(pieza(caja(1.3, 0.08, 0.08, 0.02), m, 0, 0.82, 0.66)); for (const s of [-1, 1]) { const l = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.035, 6, 16), m); l.position.set(s * 0.25, 0.8, 0.66); cab.add(l); } }
  if (R.accesorio === "mochila") tronco.add(pieza(caja(1.6, 1.6, 0.6, 0.15), mat("#c0392b"), 0, 1.05, -0.75));
  if (R.accesorio === "collar") tronco.add(pieza(caja(1.0, 0.1, 0.05, 0.02), mat("#f2c94c", { metal: 0.7, rugoso: 0.3 }), 0, 1.75, 0.53));
  if (R.accesorio === "audifonos") { const m = mat("#222"); cab.add(pieza(caja(1.5, 0.14, 0.3, 0.05), m, 0, 1.38, 0)); for (const s of [-1, 1]) cab.add(pieza(caja(0.2, 0.5, 0.5, 0.08), m, s * 0.72, 0.75, 0)); }
  const sombraBlob = new THREE.Mesh(new THREE.CircleGeometry(1.4, 20), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.18, depthWrite: false }));
  sombraBlob.rotation.x = -Math.PI / 2; sombraBlob.position.y = 0.02; raiz.add(sombraBlob); sombraBlob.visible = o.manchaSombra ?? false;
  if (o.esc) raiz.scale.setScalar(o.esc);
  E?.pon(raiz);
  const P = {
    objeto: raiz, cuerpo, tronco, cab, brazos, piernas, ropa: R, mano: (lado = 1) => brazos[lado > 0 ? 1 : 0],
    // Posición y gesto del fotograma (todo opcional).
    poner(q = {}) {
      if (q.pos) raiz.position.set(q.pos[0], q.pos[1] ?? 0, q.pos[2]);
      if (q.rumbo != null) raiz.rotation.y = q.rumbo;
      if (q.esc != null) raiz.scale.setScalar(q.esc);
      if (q.visible != null) raiz.visible = q.visible;
      const p = { ...POSE_QUIETA, ...(q.pose || {}) };
      cuerpo.position.y = p.salto || 0;
      tronco.rotation.set(p.tronco || 0, p.giro || 0, p.ladea || 0);
      // brazos: [hacia delante (rad), hacia fuera (rad)]; izquierda = bi (x negativo), derecha = bd
      brazos[0].rotation.set(-(p.bi[0] || 0), 0, -(p.bi[1] || 0));
      brazos[1].rotation.set(-(p.bd[0] || 0), 0, p.bd[1] || 0);
      piernas[0].rotation.set(-(p.pi[0] || 0), 0, -(p.pi[1] || 0));
      piernas[1].rotation.set(-(p.pd[0] || 0), 0, p.pd[1] || 0);
      cab.rotation.set(p.cab[1] || 0, p.cab[0] || 0, p.cab[2] || 0);
      const tum = q.tumbado || 0;
      cuerpo.rotation.x = -Math.PI / 2 * tum; cuerpo.position.z = 0; if (tum) cuerpo.position.y += 0.55 * tum;
      if (q.cara !== undefined || q.parpadeo !== undefined || q.boca !== undefined || q.mira || q.ojosRojos !== undefined) {
        this._c = { ...(this._c || {}), ...(q.cara !== undefined ? { cara: q.cara } : {}), ...(q.parpadeo !== undefined ? { parpadeo: q.parpadeo } : {}), ...(q.boca !== undefined ? { boca: q.boca } : {}), ...(q.mira ? { mira: q.mira } : {}), ...(q.ojosRojos !== undefined ? { rojos: q.ojosRojos } : {}) };
      }
      const c = this._c || {};
      const t = texCara(c.cara || "normal", { parpadeo: c.parpadeo ?? 1, boca: c.boca ?? 0, mira: c.mira, rojos: c.rojos });
      if (caraMat.map !== t) { caraMat.map = t; caraMat.needsUpdate = true; }
      if (c.rojos) { caraMat.emissive = new THREE.Color("#ffffff"); caraMat.emissiveMap = t; caraMat.emissiveIntensity = 1.4; } else if (caraMat.emissiveMap) { caraMat.emissiveMap = null; caraMat.emissiveIntensity = 0; caraMat.needsUpdate = true; }
      return this;
    },
    // Dónde está algo del personaje en el mundo: "cabeza", "ojos", "mano-d", "mano-i", "pies".
    donde(que = "cabeza") {
      raiz.updateWorldMatrix(true, true);
      const v = new THREE.Vector3();
      if (que === "cabeza") cab.localToWorld(v.set(0, 0.72, 0));
      else if (que === "ojos") cab.localToWorld(v.set(0, 0.82, 0.64));
      else if (que === "mano-d") brazos[1].localToWorld(v.set(0, -1.8, 0));
      else if (que === "mano-i") brazos[0].localToWorld(v.set(0, -1.8, 0));
      else raiz.localToWorld(v.set(0, 0, 0));
      return [v.x, v.y, v.z];
    },
    // Pegar un objeto a la mano (sigue al brazo): lado 1 = derecha.
    sostener(obj, lado = 1, desplaza = [0, -1.9, 0.4]) { const b = brazos[lado > 0 ? 1 : 0]; const o3 = obj.objeto || obj; o3.position.set(...desplaza); b.add(o3); return obj; },
  };
  P.poner({ cara: o.cara || "normal" });
  return P;
}

// ── poses (valores en radianes) ──────────────────────────────────────────────────────────────────
export const POSE_QUIETA = { bi: [0, 0.06], bd: [0, 0.06], pi: [0, 0], pd: [0, 0], cab: [0, 0, 0], tronco: 0, giro: 0, ladea: 0, salto: 0 };
export const poseAnda = (fase, brio = 1) => { const s = Math.sin(fase) * 0.7 * brio; return { ...POSE_QUIETA, bi: [-s, 0.06], bd: [s, 0.06], pi: [s, 0], pd: [-s, 0], salto: Math.abs(Math.cos(fase)) * 0.12 * brio, cab: [0, 0.02, 0] }; };
export const poseCorre = (fase, brio = 1) => { const s = Math.sin(fase) * 1.1 * brio; return { ...POSE_QUIETA, bi: [-s, 0.12], bd: [s, 0.12], pi: [s * 0.95, 0], pd: [-s * 0.95, 0], tronco: 0.22 * brio, salto: Math.abs(Math.cos(fase)) * 0.45 * brio, cab: [0, -0.1, 0] }; };
export const poseSostiene = (u = 1) => ({ ...POSE_QUIETA, bi: [1.2 * u, -0.25 * u], bd: [1.2 * u, -0.25 * u] });
export const poseBrazosArriba = (u = 1, fase = 0) => ({ ...POSE_QUIETA, bi: [2.9 * u, 0.25 + 0.15 * Math.sin(fase)], bd: [2.9 * u, 0.25 + 0.15 * Math.sin(fase + 1)], salto: Math.max(0, Math.sin(fase)) * 0.6 * u });
export const poseSenala = (lado = 1, u = 1) => ({ ...POSE_QUIETA, [lado > 0 ? "bd" : "bi"]: [1.55 * u, 0.1], cab: [0.2 * lado * u, 0, 0] });
export const poseSaluda = (fase, lado = 1) => ({ ...POSE_QUIETA, [lado > 0 ? "bd" : "bi"]: [2.6, 0.35 + 0.35 * Math.sin(fase)] });
export const poseSentado = () => ({ ...POSE_QUIETA, pi: [1.57, 0], pd: [1.57, 0], bi: [0.5, 0.05], bd: [0.5, 0.05], salto: -1.0 });
export const poseManosCabeza = (u = 1) => ({ ...POSE_QUIETA, bi: [2.8 * u, -0.42 * u], bd: [2.8 * u, -0.42 * u], cab: [0, 0.1, 0] });
export const poseCruzado = () => ({ ...POSE_QUIETA, bi: [1.1, -0.75], bd: [1.0, -0.75] });
export const poseHabla = (t, fuerza = 1) => ({ ...POSE_QUIETA, bd: [0.6 + 0.3 * Math.sin(t * 3) * fuerza, 0.15], bi: [0.2 + 0.15 * Math.sin(t * 2.3 + 1) * fuerza, 0.08], cab: [0.08 * Math.sin(t * 1.7), 0.04 * Math.sin(t * 2.9), 0] });
export const poseRespira = (t) => ({ ...POSE_QUIETA, bi: [0.02 * Math.sin(t * 1.6), 0.07], bd: [0.02 * Math.sin(t * 1.6 + 0.4), 0.07], cab: [0.03 * Math.sin(t * 0.5), 0.02 * Math.sin(t * 0.8), 0] });
export const poseBaila = (t) => ({ ...POSE_QUIETA, bi: [1.2 + 0.8 * Math.sin(t * 6), 0.5], bd: [1.2 - 0.8 * Math.sin(t * 6), 0.5], pi: [0.3 * Math.max(0, Math.sin(t * 6)), 0], pd: [0.3 * Math.max(0, -Math.sin(t * 6)), 0], giro: 0.3 * Math.sin(t * 3), salto: Math.abs(Math.sin(t * 6)) * 0.3 });
export const poseAbraza = (u = 1) => ({ ...POSE_QUIETA, bi: [1.35 * u, -0.55 * u], bd: [1.35 * u, -0.55 * u], cab: [0.25 * u, 0.1 * u, 0] });
export const poseRodillas = (u = 1) => ({ ...POSE_QUIETA, pi: [-1.5 * u, 0], pd: [-1.5 * u, 0], salto: -1.5 * u, tronco: 0.1 * u });
export const poseLevanta = (lado = 1, u = 1) => ({ ...POSE_QUIETA, [lado > 0 ? "bd" : "bi"]: [3.05 * u, 0.08], cab: [0, -0.35 * u, 0] });
export const poseCaido = () => ({ ...POSE_QUIETA, bi: [0.2, 0.5], bd: [0.3, 0.3], cab: [0.4, 0, 0] });
// Mezcla dos poses (u: 0 → a, 1 → b).
export function mezPose(a, b, u) {
  const o = {};
  for (const k of Object.keys(POSE_QUIETA)) { const x = a[k] ?? POSE_QUIETA[k], y = b[k] ?? POSE_QUIETA[k]; o[k] = Array.isArray(x) ? x.map((xx, i) => xx + ((y[i] ?? 0) - xx) * u) : x + (y - x) * u; }
  return o;
}
// La boca cuando habla: abre y cierra con la voz entre a y b (segundos).
export const bocaHabla = (t, a, b, vel = 15) => (t >= a && t <= b ? Math.max(0, Math.sin((t - a) * vel)) * 0.9 : 0);
