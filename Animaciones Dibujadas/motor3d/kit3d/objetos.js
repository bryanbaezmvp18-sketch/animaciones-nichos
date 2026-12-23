// La utilería: casas, edificios, tiendas, árboles, autos, bancas, mesas, sillas, sombrillas, faroles, fuente, pozo,
// escaleras, vallas, señales, juegos del parque, cajas, muebles de casa... Cada función devuelve un THREE.Group listo
// para E.pon(...). Todos se apoyan en y = 0 y miran hacia +z (su frente) con rumbo 0.
// Opciones comunes a todos: { pos: [x,y,z], rumbo (radianes), esc }.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mat } from "./materiales.js";
import { azar, elige } from "./util.js";
import { texAgua, texFachada, texLetrero, texMadera, texTejas, texLadrillo, texPiedra } from "./texturas.js";

const GEO = new Map();
const geo = (k, f) => { let g = GEO.get(k); if (!g) { g = f(); GEO.set(k, g); } return g; };
export function limpiarGeometrias() { for (const g of GEO.values()) g.dispose(); GEO.clear(); }
const sombra = (o, s = true) => { o.castShadow = s; o.receiveShadow = true; return o; };
const M = (m) => (typeof m === "string" ? mat(m) : m);
// Un bloque: w × h × d, centrado en (x, y, z). r > 0: con las aristas redondeadas.
export function bloque(w, h, d, m, x = 0, y = 0, z = 0, r = 0) {
  const g = r > 0 ? geo(`rb${w},${h},${d},${r}`, () => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2, h / 2, d / 2))) : geo(`b${w},${h},${d}`, () => new THREE.BoxGeometry(w, h, d));
  const o = sombra(new THREE.Mesh(g, Array.isArray(m) ? m : M(m))); o.position.set(x, y, z); return o;
}
export function cilindro(r1, r2, h, m, x = 0, y = 0, z = 0, lados = 16) {
  const o = sombra(new THREE.Mesh(geo(`c${r1},${r2},${h},${lados}`, () => new THREE.CylinderGeometry(r1, r2, h, lados)), M(m))); o.position.set(x, y, z); return o;
}
export function esfera(r, m, x = 0, y = 0, z = 0, detalle = 1) {
  const o = sombra(new THREE.Mesh(geo(`i${r},${detalle}`, () => new THREE.IcosahedronGeometry(r, detalle)), typeof m === "string" ? mat(m, { plano: true }) : m)); o.position.set(x, y, z); return o;
}
// Coloca un grupo según las opciones comunes.
export function colocar(g, o = {}) {
  if (o.pos) g.position.set(o.pos[0], o.pos[1] ?? 0, o.pos[2]);
  if (o.rumbo) g.rotation.y = o.rumbo;
  if (o.esc) Array.isArray(o.esc) ? g.scale.set(...o.esc) : g.scale.setScalar(o.esc);
  return g;
}
export const grupo = (...hijos) => { const g = new THREE.Group(); hijos.flat().forEach((h) => h && g.add(h)); return g; };
const letreroMat = (texto, op, brillo) => { const t = texLetrero(texto, op); return new THREE.MeshStandardMaterial({ map: t, emissive: new THREE.Color("#ffffff"), emissiveMap: t, emissiveIntensity: brillo, roughness: 0.6 }); };

// ── edificios ─────────────────────────────────────────────────────────────────────────────────────
// Casa con techo a dos aguas. o: { ancho, fondo, pisos, color, techo, puerta, noche, estilo: "tejas" | "plano",
// chimenea, macetas, semilla }
export function casa(o = {}) {
  const r = azar(o.semilla ?? 1);
  const W = o.ancho ?? 8, D = o.fondo ?? 7, pisos = o.pisos ?? 1, Hp = 3.4, H = Hp * pisos + 0.4;
  const color = o.color ?? elige(r, ["#f2e6c9", "#cfe3d4", "#f6d6c2", "#d6e4f2", "#f2d98a", "#e9c4c4", "#c9dfb0"]);
  const colTecho = o.techo ?? elige(r, ["#c2452d", "#3c4a6b", "#8a3b2a", "#4f5a6a", "#a0522d"]);
  const g = new THREE.Group();
  const pared = mat(color, { rugoso: 0.9 });
  g.add(bloque(W, H, D, pared, 0, H / 2, 0));
  g.add(bloque(W + 0.3, 0.4, D + 0.3, "#8f8a84", 0, 0.2, 0));
  if ((o.estilo ?? "tejas") === "tejas") {
    const techo = mat("#ffffff", { rugoso: 0.7, mapa: texTejas([3, 2], colTecho) });
    const alto = W * 0.38, lado = Math.hypot(W / 2 + 0.5, alto), ang = Math.atan2(alto, W / 2 + 0.5);
    for (const s of [-1, 1]) { const t = bloque(lado, 0.3, D + 1.2, techo, s * (W / 4 + 0.25), H + alto / 2, 0); t.rotation.z = -s * ang; g.add(t); }
    const tri = geo(`tri${W},${alto},${D}`, () => { const s = new THREE.Shape(); s.moveTo(-W / 2, 0); s.lineTo(W / 2, 0); s.lineTo(0, alto); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: D - 0.02, bevelEnabled: false }); });
    const h = sombra(new THREE.Mesh(tri, pared)); h.position.set(0, H, -D / 2 + 0.01); g.add(h);
    if (o.chimenea ?? r() < 0.5) g.add(bloque(0.9, 2.2, 0.9, mat("#ffffff", { mapa: texLadrillo([1, 2], "#8a5a4a") }), W * 0.22, H + alto * 0.6, -D * 0.2));
  } else g.add(bloque(W + 0.4, 0.4, D + 0.4, "#7d838f", 0, H + 0.2, 0));
  const marco = mat("#ffffff", { rugoso: 0.5 }), vidrio = o.noche ? mat("#ffd98a", { emite: 1.1, colorEmite: "#ffcf73" }) : mat("#8fc3e8", { rugoso: 0.15, metal: 0.1 });
  const cols = Math.max(2, Math.floor(W / 3)), cPuerta = Math.floor(cols / 2);
  for (let p = 0; p < pisos; p++) {
    const y = p * Hp + 2.0;
    for (let c = 0; c < cols; c++) {
      const x = -W / 2 + (c + 0.5) * (W / cols);
      if (p === 0 && c === cPuerta) continue;
      const on = !o.noche || r() < 0.75;
      g.add(bloque(1.5, 1.7, 0.16, marco, x, y, D / 2 + 0.05));
      g.add(bloque(1.2, 1.4, 0.18, on ? vidrio : mat("#2a3040"), x, y, D / 2 + 0.06));
      g.add(bloque(0.1, 1.4, 0.2, marco, x, y, D / 2 + 0.08));
      if (o.macetas ?? true) { g.add(bloque(1.5, 0.3, 0.4, "#8a5a3c", x, y - 1.0, D / 2 + 0.25)); for (let i = 0; i < 3; i++) g.add(esfera(0.22, elige(r, ["#e8473b", "#f28db2", "#f2c94c", "#ffffff"]), x - 0.45 + i * 0.45, y - 0.72, D / 2 + 0.3, 0)); }
    }
  }
  const xp = -W / 2 + (cPuerta + 0.5) * (W / cols), colPuerta = o.puerta ?? elige(r, ["#7a4a2a", "#2f5f8f", "#2e7d32", "#9b2b26"]);
  g.add(bloque(1.6, 2.6, 0.2, mat("#ffffff", { mapa: texMadera([1, 1], colPuerta) }), xp, 1.7, D / 2 + 0.06));
  g.add(bloque(0.2, 0.2, 0.15, mat("#f2c94c", { metal: 0.8, rugoso: 0.3 }), xp + 0.5, 1.7, D / 2 + 0.2));
  g.add(bloque(2.4, 0.3, 1.0, "#a8a29a", xp, 0.15, D / 2 + 0.5));
  if (o.noche) { const l = new THREE.PointLight("#ffcf80", 6, 7, 2); l.position.set(xp, 3.2, D / 2 + 0.8); g.add(l); }
  g.alto = H; g.puerta = [xp, 0, D / 2 + 0.6];
  return colocar(g, o);
}

// Edificio alto con fachada de ventanas (una textura: muy barato). o: { ancho, alto, fondo, color, noche, azotea, tienda, colorTienda, balcones, semilla }
export function edificio(o = {}) {
  const r = azar(o.semilla ?? 2);
  const W = o.ancho ?? 12, H = o.alto ?? 30, D = o.fondo ?? 12;
  const color = o.color ?? elige(r, ["#d9c7a3", "#c9d6e3", "#e3c9c9", "#bfc8b0", "#e8dcc0", "#a9b8c9", "#d6b89a"]);
  const filas = Math.max(2, Math.round(H / 3.4));
  const f = texFachada({ color, columnas: Math.max(2, Math.round(W / 3)), filas, semilla: o.semilla ?? 2, encendidas: o.noche ? 0.55 : 0, balcones: o.balcones });
  const fz = texFachada({ color, columnas: Math.max(2, Math.round(D / 3)), filas, semilla: (o.semilla ?? 2) + 7, encendidas: o.noche ? 0.5 : 0, balcones: o.balcones });
  const cara = (t) => new THREE.MeshStandardMaterial({ map: t.mapa, emissive: new THREE.Color(o.noche ? "#ffffff" : "#000000"), emissiveMap: o.noche ? t.emite : null, emissiveIntensity: o.noche ? 1.2 : 0, roughness: 0.85 });
  const mF = cara(f), mL = cara(fz), mT = mat("#7d838f");
  const g = new THREE.Group();
  const cuerpo = sombra(new THREE.Mesh(geo(`b${W},${H},${D}`, () => new THREE.BoxGeometry(W, H, D)), [mL, mL, mT, mT, mF, mF])); cuerpo.position.y = H / 2; g.add(cuerpo);
  g.add(bloque(W + 0.6, 0.6, D + 0.6, "#8f949c", 0, H + 0.3, 0));
  if (o.azotea ?? true) { g.add(bloque(W * 0.3, 2, D * 0.3, "#9aa0a8", W * 0.2, H + 1.6, -D * 0.15)); if (r() < 0.6) g.add(cilindro(1.1, 1.1, 2.4, "#7a5a3a", -W * 0.25, H + 1.8, D * 0.2, 10)); }
  if (o.tienda) {
    g.add(bloque(W - 1, 3.2, 0.2, mat("#2a3040", { rugoso: 0.2 }), 0, 1.9, D / 2 + 0.05));
    g.add(bloque(W - 0.6, 1.1, 0.3, letreroMat(o.tienda, { fondo: o.colorTienda || "#c0392b" }, o.noche ? 0.9 : 0.15), 0, 4.1, D / 2 + 0.15));
  }
  g.alto = H;
  return colocar(g, o);
}

// Tienda de pueblo con toldo de rayas y letrero. o: { ancho, color, techo, toldo: [c1, c2], nombre, noche, semilla }
export function tienda(o = {}) {
  const W = o.ancho ?? 7, D = 6, H = 3.8;
  const g = casa({ ancho: W, fondo: D, pisos: 1, color: o.color ?? "#f2e6c9", techo: o.techo, noche: o.noche, macetas: false, semilla: o.semilla ?? 5, chimenea: false });
  const [a, b] = o.toldo ?? ["#e8473b", "#ffffff"];
  const c = document.createElement("canvas"); c.width = 256; c.height = 64; const x = c.getContext("2d");
  for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? b : a; x.fillRect(i * 32, 0, 32, 64); }
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
  const toldo = bloque(W + 0.4, 0.15, 2.2, new THREE.MeshStandardMaterial({ map: tx, roughness: 0.8 }), 0, 3.0, D / 2 + 1.0); toldo.rotation.x = 0.35; g.add(toldo);
  if (o.nombre) g.add(bloque(W * 0.8, 0.9, 0.2, letreroMat(o.nombre, { fondo: "#2b2f3a", tinta: "#ffe08a" }, o.noche ? 0.8 : 0.1), 0, H + 0.5, D / 2 + 0.2));
  g.add(bloque(W * 0.36, 1.8, 0.1, o.noche ? mat("#ffe0a0", { emite: 0.9 }) : mat("#bfe0f5", { rugoso: 0.1 }), W * 0.25, 1.8, D / 2 + 0.12));
  return colocar(g, o);
}

// ── naturaleza ────────────────────────────────────────────────────────────────────────────────────
// Árbol. o: { tipo: "redondo" | "pino" | "palmera" | "otono" | "cerezo" | "seco", alto, semilla }. g.brisa(t) lo mece.
export function arbol(o = {}) {
  const r = azar(o.semilla ?? 3), tipo = o.tipo ?? "redondo", A = (o.alto ?? 9) * (0.85 + r() * 0.3);
  const g = new THREE.Group(), copa = new THREE.Group(); g.add(copa);
  const tronco = mat(tipo === "seco" ? "#6a5040" : "#8a5a3c", { rugoso: 0.95 });
  if (tipo === "pino") {
    g.add(cilindro(0.35, 0.5, A * 0.3, tronco, 0, A * 0.15, 0, 7));
    const verde = elige(r, ["#2e6b3a", "#3a7d44", "#2f5f3a"]);
    for (let i = 0; i < 4; i++) { const c = sombra(new THREE.Mesh(geo(`cono${i}`, () => new THREE.ConeGeometry(3.2 - i * 0.65, 3.4, 8)), mat(verde, { plano: true }))); c.position.y = A * 0.3 + i * 1.7 + 1; c.rotation.y = r() * 3; copa.add(c); }
  } else if (tipo === "palmera") {
    const n = 6; let x = 0;
    for (let i = 0; i < n; i++) { const s = cilindro(0.38 - i * 0.03, 0.42 - i * 0.03, A / n, "#a07a4a", x, (i + 0.5) * A / n, 0, 7); s.rotation.z = -0.05 * i; x += 0.12 * i; g.add(s); }
    copa.position.set(x, A, 0);
    for (let i = 0; i < 7; i++) { const p = new THREE.Group(); p.add(bloque(4.2, 0.12, 1.0, mat("#3f9a3a", { plano: true }), 2.0, -0.3, 0)); p.rotation.y = (i / 7) * Math.PI * 2; p.rotation.z = -0.4; copa.add(p); }
  } else {
    g.add(cilindro(0.45, 0.65, A * 0.5, tronco, 0, A * 0.25, 0, 8));
    if (tipo !== "seco") {
      const colores = tipo === "otono" ? ["#e8853d", "#d1453b", "#f2c94c"] : tipo === "cerezo" ? ["#f6b8cf", "#f28db2", "#ffd0e0"] : ["#4caf50", "#5cbf4a", "#43a047", "#6bc25a"];
      const n = 4 + Math.floor(r() * 3);
      for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + r(), d = i === 0 ? 0 : 1.6 + r() * 0.8; copa.add(esfera(Math.round((2.2 + r() * 1.2) * 10) / 10, mat(elige(r, colores), { plano: true, rugoso: 0.9 }), Math.cos(a) * d, A * 0.62 + r() * 1.6 + (i === 0 ? 1.2 : 0), Math.sin(a) * d, 1)); }
    } else for (let i = 0; i < 5; i++) { const b = cilindro(0.12, 0.2, 3, tronco, 0, A * 0.5 + 1, 0, 5); b.rotation.z = (r() - 0.5) * 1.6; b.rotation.y = r() * 6; copa.add(b); }
  }
  const fase = r() * 10;
  g.brisa = (t, fuerza = 1) => { copa.rotation.z = Math.sin(t * 1.3 + fase) * 0.025 * fuerza; copa.rotation.x = Math.sin(t * 0.9 + fase * 1.7) * 0.02 * fuerza; };
  return colocar(g, o);
}
export function arbusto(o = {}) {
  const r = azar(o.semilla ?? 4), g = new THREE.Group(), c = o.color ?? "#4f9a3f";
  for (let i = 0; i < 3; i++) g.add(esfera(Math.round((0.9 + r() * 0.5) * 10) / 10, mat(c, { plano: true }), (i - 1) * 0.9, 0.7, (r() - 0.5) * 0.6, 1));
  if (o.flores) for (let i = 0; i < 6; i++) g.add(esfera(0.16, o.flores, (r() - 0.5) * 2.6, 0.9 + r() * 0.8, 0.5 + r() * 0.3, 0));
  return colocar(g, o);
}
export function flores(o = {}) {
  const r = azar(o.semilla ?? 6), g = new THREE.Group(), n = o.n ?? 12, R = o.radio ?? 1.5;
  for (let i = 0; i < n; i++) { const x = (r() - 0.5) * 2 * R, z = (r() - 0.5) * 2 * R; g.add(cilindro(0.04, 0.04, 0.6, "#3f8f3a", x, 0.3, z, 4)); g.add(esfera(0.18, elige(r, o.colores ?? ["#e8473b", "#f2c94c", "#f28db2", "#ffffff", "#8e5bd6"]), x, 0.65, z, 0)); }
  return colocar(g, o);
}
export function roca(o = {}) {
  const r = azar(o.semilla ?? 7), s = o.tam ?? 1.5;
  const m = esfera(s, mat(o.color ?? "#8f8a84", { plano: true, rugoso: 1 }), 0, s * 0.4, 0, 0); m.scale.set(1 + r() * 0.5, 0.6 + r() * 0.3, 1 + r() * 0.4); m.rotation.y = r() * 6;
  return colocar(grupo(m), o);
}
// Cerro o montaña de fondo (low poly). o: { alto, ancho, color, nieve, semilla }
export function montana(o = {}) {
  const A = o.alto ?? 80, W = o.ancho ?? 120, sem = o.semilla ?? 1;
  const g = new THREE.Group();
  const ge = geo(`mont${A},${W},${sem}`, () => {
    const ge = new THREE.ConeGeometry(W / 2, A, 9, 3), r = azar(sem), p = ge.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getY(i) < A / 2 - 1) { p.setX(i, p.getX(i) * (0.85 + r() * 0.3)); p.setZ(i, p.getZ(i) * (0.85 + r() * 0.3)); p.setY(i, p.getY(i) + (r() - 0.5) * A * 0.08); }
    ge.computeVertexNormals(); return ge;
  });
  const c = sombra(new THREE.Mesh(ge, mat(o.color ?? "#6f9a5a", { plano: true, rugoso: 1 })), false); c.position.y = A / 2; g.add(c);
  if (o.nieve) { const n = new THREE.Mesh(geo(`nieve${A},${W}`, () => new THREE.ConeGeometry(W * 0.17, A * 0.33, 9)), mat("#f4f6f8", { plano: true })); n.position.y = A - A * 0.165 + 0.5; g.add(n); }
  return colocar(g, o);
}
// Nube de bolas (low poly).
export function nube(o = {}) {
  const r = azar(o.semilla ?? 8), g = new THREE.Group(), s = o.tam ?? 6;
  for (let i = 0; i < 5; i++) { const b = esfera(Math.round(s * (0.6 + r() * 0.5) * 10) / 10, mat(o.color ?? "#ffffff", { plano: true, rugoso: 1, emite: 0.15, colorEmite: "#ffffff" }), (i - 2) * s * 0.75, r() * s * 0.4, (r() - 0.5) * s * 0.6, 1); b.castShadow = false; g.add(b); }
  return colocar(g, o);
}

// ── calle y suelos ────────────────────────────────────────────────────────────────────────────────
// Suelo plano grande. o: { tam, mapa (una textura de texturas.js), color, material, y }
export function suelo(o = {}) {
  const T = o.tam ?? 400, m = o.material ?? mat(o.color ?? "#ffffff", { mapa: o.mapa, rugoso: 0.95 });
  const s = new THREE.Mesh(geo(`suelo${T}`, () => new THREE.PlaneGeometry(T, T)), m); s.rotation.x = -Math.PI / 2; s.receiveShadow = true;
  if (o.y) s.position.y = o.y;
  return colocar(grupo(s), o);
}
// Calle recta a lo largo de z, con líneas y banquetas. o: { largo, ancho, banqueta, lineas }
export function calle(o = {}) {
  const L = o.largo ?? 100, W = o.ancho ?? 10, B = o.banqueta ?? 3, g = new THREE.Group();
  const asf = new THREE.Mesh(geo(`asf${W},${L}`, () => new THREE.PlaneGeometry(W, L)), mat("#3b3e45", { rugoso: 0.95 })); asf.rotation.x = -Math.PI / 2; asf.position.y = 0.02; asf.receiveShadow = true; g.add(asf);
  if (o.lineas ?? true) for (let z = -L / 2 + 2; z < L / 2; z += 6) { const l = new THREE.Mesh(geo("linea", () => new THREE.PlaneGeometry(0.3, 3)), mat("#f2e6a0", { rugoso: 0.6 })); l.rotation.x = -Math.PI / 2; l.position.set(0, 0.04, z); g.add(l); }
  for (const s of [-1, 1]) { g.add(bloque(B, 0.3, L, mat("#b8b2aa", { rugoso: 0.9 }), s * (W / 2 + B / 2), 0.15, 0)); g.add(bloque(0.25, 0.32, L, "#d9d4cc", s * (W / 2 + 0.12), 0.16, 0)); }
  return colocar(g, o);
}
export function cebra(o = {}) {
  const g = new THREE.Group(), W = o.ancho ?? 10;
  for (let x = -W / 2 + 0.6; x < W / 2; x += 1.2) { const p = new THREE.Mesh(geo("cebra", () => new THREE.PlaneGeometry(0.7, 3.2)), mat("#f4f4f2")); p.rotation.x = -Math.PI / 2; p.position.set(x, 0.05, 0); g.add(p); }
  return colocar(g, o);
}
// Plaza circular con borde. o: { radio, mapa, material }
export function plazaCircular(o = {}) {
  const R = o.radio ?? 16, g = new THREE.Group();
  const p = new THREE.Mesh(geo(`plaza${R}`, () => new THREE.CircleGeometry(R, 48)), o.material ?? mat("#ffffff", { mapa: o.mapa, rugoso: 0.9 })); p.rotation.x = -Math.PI / 2; p.position.y = 0.05; p.receiveShadow = true; g.add(p);
  const b = new THREE.Mesh(geo(`borde${R}`, () => new THREE.TorusGeometry(R, 0.25, 6, 64)), mat("#9a948c")); b.rotation.x = Math.PI / 2; b.position.y = 0.1; b.receiveShadow = true; g.add(b);
  return colocar(g, o);
}
// Agua (lago, estanque, río). g.ondas(t) la mueve. o: { forma: "circulo" | "rect", radio, ancho, largo, nivel }
export function agua(o = {}) {
  const t = texAgua([3, 3]).clone(); t.needsUpdate = true;
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.92 });
  const ge = o.forma === "rect" ? new THREE.PlaneGeometry(o.ancho ?? 20, o.largo ?? 12) : new THREE.CircleGeometry(o.radio ?? 8, 40);
  const a = new THREE.Mesh(ge, m); a.rotation.x = -Math.PI / 2; a.position.y = o.nivel ?? 0.08; a.receiveShadow = true;
  const g = grupo(a);
  if (o.forma !== "rect") { const b = new THREE.Mesh(new THREE.TorusGeometry(o.radio ?? 8, 0.6, 6, 40), mat("#8f8a84", { plano: true })); b.rotation.x = Math.PI / 2; b.position.y = 0.15; b.scale.z = 0.5; g.add(b); }
  g.ondas = (tt) => t.offset.set(tt * 0.02, tt * 0.035);
  return colocar(g, o);
}

// ── vehículos ─────────────────────────────────────────────────────────────────────────────────────
// Auto. o: { tipo: "sedan" | "taxi" | "policia" | "camioneta" | "bus" | "deportivo" | "ambulancia", color, luces, semilla }
// g.rodar(distancia) gira las ruedas; g.sirena(t) hace parpadear las luces de policía/ambulancia; g.largo.
export function auto(o = {}) {
  const r = azar(o.semilla ?? 9), tipo = o.tipo ?? "sedan";
  const porTipo = { taxi: "#f2c94c", policia: "#f4f4f4", ambulancia: "#f4f4f4", bus: "#f2a81d" };
  const color = o.color ?? porTipo[tipo] ?? elige(r, ["#d1453b", "#3f7fd6", "#4caf50", "#f4f4f4", "#2a2d33", "#8e5bd6", "#e8853d", "#9aa0a8"]);
  const dims = { sedan: [3.4, 7, 1.1, 1.0], taxi: [3.4, 7, 1.1, 1.0], policia: [3.4, 7, 1.1, 1.0], deportivo: [3.4, 7.2, 0.95, 0.8], camioneta: [3.6, 7.6, 1.5, 1.3], ambulancia: [3.8, 8.2, 2.2, 0], bus: [4, 16, 3.2, 0] }[tipo] || [3.4, 7, 1.1, 1.0];
  const [W, L, Hc, Hk] = dims, g = new THREE.Group(), cuerpo = new THREE.Group(); g.add(cuerpo);
  const pintura = mat(color, { rugoso: 0.35, metal: 0.25 }), vidrio = mat("#2a3a4a", { rugoso: 0.1, metal: 0.4 }), negro = mat("#1d1f24", { rugoso: 0.8 });
  cuerpo.add(bloque(W, Hc, L, pintura, 0, 0.75 + Hc / 2, 0, 0.3));
  if (Hk > 0) { cuerpo.add(bloque(W * 0.86, Hk, L * 0.5, pintura, 0, 0.75 + Hc + Hk / 2 - 0.05, -L * 0.05, 0.3)); cuerpo.add(bloque(W * 0.88, Hk * 0.72, L * 0.46, vidrio, 0, 0.75 + Hc + Hk / 2, -L * 0.05, 0.25)); }
  else { const n = tipo === "bus" ? 6 : 2; for (const s of [-1, 1]) for (let i = 0; i < n; i++) cuerpo.add(bloque(0.1, Hc * 0.35, L / n * 0.7, vidrio, s * W / 2, 0.75 + Hc * 0.68, -L / 2 + (i + 0.5) * L / n)); cuerpo.add(bloque(W * 0.85, Hc * 0.4, 0.1, vidrio, 0, 0.75 + Hc * 0.68, L / 2)); }
  const faro = mat("#fffbe0", { emite: o.luces ? 2 : 0.3 }), freno = mat("#ff3030", { emite: o.luces ? 1.5 : 0.3 });
  for (const s of [-1, 1]) { cuerpo.add(bloque(0.7, 0.35, 0.1, faro, s * (W / 2 - 0.55), 1.1, L / 2 + 0.02)); cuerpo.add(bloque(0.7, 0.3, 0.1, freno, s * (W / 2 - 0.55), 1.15, -L / 2 - 0.02)); }
  cuerpo.add(bloque(W + 0.1, 0.35, 0.3, negro, 0, 0.75, L / 2 + 0.05)); cuerpo.add(bloque(W + 0.1, 0.35, 0.3, negro, 0, 0.75, -L / 2 - 0.05));
  if (tipo === "taxi") cuerpo.add(bloque(1.2, 0.4, 0.5, letreroMat("TAXI", { fondo: "#222", tinta: "#f2c94c" }, 0.4), 0, 0.75 + Hc + Hk + 0.2, -L * 0.05));
  if (tipo === "policia") cuerpo.add(bloque(W + 0.02, 0.3, L * 0.6, "#1f3f7a", 0, 0.75 + Hc * 0.5, 0));
  if (tipo === "ambulancia") cuerpo.add(bloque(W + 0.02, 0.4, L * 0.98, "#d1453b", 0, 1.6, 0));
  let luzA = null, luzB = null;
  if (tipo === "policia" || tipo === "ambulancia") { luzA = mat("#ff2a2a", { emite: 1 }).clone(); luzB = mat("#2a6aff", { emite: 1 }).clone(); const y = 0.75 + Hc + (Hk || 0) + 0.15; cuerpo.add(bloque(0.7, 0.3, 0.4, luzA, -0.45, y, -L * 0.05)); cuerpo.add(bloque(0.7, 0.3, 0.4, luzB, 0.45, y, -L * 0.05)); }
  const ruedas = [], zr = L / 2 - (tipo === "bus" ? 2.5 : 1.3);
  for (const s of [-1, 1]) for (const z of [-zr, zr]) {
    const w = new THREE.Group(); w.position.set(s * (W / 2 - 0.25), 0.62, z);
    const llanta = cilindro(0.62, 0.62, 0.5, negro, 0, 0, 0, 16); llanta.rotation.z = Math.PI / 2; w.add(llanta);
    const rin = cilindro(0.32, 0.32, 0.52, mat("#c9ced8", { metal: 0.7, rugoso: 0.3 }), 0, 0, 0, 8); rin.rotation.z = Math.PI / 2; w.add(rin);
    g.add(w); ruedas.push(w);
  }
  if (o.luces) for (const s of [-1, 1]) { const l = new THREE.SpotLight("#fff2d0", 30, 30, 0.5, 0.5, 1.5); l.position.set(s * (W / 2 - 0.55), 1.1, L / 2); l.target.position.set(s * 1.5, 0, L / 2 + 14); g.add(l, l.target); }
  g.rodar = (d) => { for (const w of ruedas) w.rotation.x = d / 0.62; cuerpo.position.y = Math.sin(d * 3) * 0.02; };
  g.sirena = (t) => { if (!luzA) return; const on = Math.sin(t * 14) > 0; luzA.emissiveIntensity = on ? 3 : 0.2; luzB.emissiveIntensity = on ? 0.2 : 3; };
  g.largo = L;
  return colocar(g, o);
}
export function bici(o = {}) {
  const g = new THREE.Group(), m = mat(o.color ?? "#d1453b", { metal: 0.3, rugoso: 0.4 }), n = mat("#1d1f24");
  for (const z of [-1, 1]) { const w = new THREE.Mesh(geo("ruedaBici", () => new THREE.TorusGeometry(0.7, 0.08, 6, 20)), n); w.rotation.y = Math.PI / 2; w.position.set(0, 0.75, z); w.castShadow = true; g.add(w); }
  g.add(bloque(0.12, 0.12, 2, m, 0, 1.3, 0)); g.add(bloque(0.1, 0.9, 0.1, m, 0, 1.0, -0.2)); g.add(bloque(0.4, 0.12, 0.6, n, 0, 1.5, -0.4)); g.add(bloque(0.9, 0.1, 0.1, n, 0, 1.75, 0.9));
  return colocar(g, o);
}

// ── mobiliario urbano ─────────────────────────────────────────────────────────────────────────────
export function banca(o = {}) {
  const g = new THREE.Group(), madera = mat("#ffffff", { mapa: texMadera([1, 1], o.color ?? "#b5703f") }), hierro = mat("#2a2d33", { metal: 0.5, rugoso: 0.5 });
  for (let i = 0; i < 3; i++) g.add(bloque(4, 0.15, 0.36, madera, 0, 1.1, -0.45 + i * 0.42));
  for (let i = 0; i < 2; i++) { const r = bloque(4, 0.15, 0.36, madera, 0, 1.6 + i * 0.45, -0.75); r.rotation.x = -0.18; g.add(r); }
  for (const s of [-1, 1]) { g.add(bloque(0.15, 1.1, 1.2, hierro, s * 1.7, 0.55, -0.1)); g.add(bloque(0.15, 1.2, 0.15, hierro, s * 1.7, 1.7, -0.8)); }
  g.asiento = [0, 1.15, 0];   // donde se sienta un personaje (con poseSentado)
  return colocar(g, o);
}
// Mesa. o: { redonda (true), color, ancho, fondo, mantel }
export function mesa(o = {}) {
  const g = new THREE.Group(), c = o.color ?? "#f4f4f2";
  if (o.redonda ?? true) { g.add(cilindro(1.4, 1.4, 0.15, mat(c, { rugoso: 0.5 }), 0, 2.3, 0, 24)); g.add(cilindro(0.12, 0.12, 2.2, mat("#3a3d44", { metal: 0.6 }), 0, 1.15, 0, 8)); g.add(cilindro(0.7, 0.7, 0.1, "#3a3d44", 0, 0.05, 0, 16)); }
  else { const W = o.ancho ?? 4, D = o.fondo ?? 2.4, mm = mat("#ffffff", { mapa: texMadera([1, 1], c === "#f4f4f2" ? "#a66f43" : c) }); g.add(bloque(W, 0.2, D, mm, 0, 2.3, 0)); for (const x of [-1, 1]) for (const z of [-1, 1]) g.add(bloque(0.2, 2.2, 0.2, mm, x * (W / 2 - 0.3), 1.1, z * (D / 2 - 0.3))); }
  if (o.mantel) g.add(cilindro(1.45, 1.45, 0.05, o.mantel, 0, 2.4, 0, 24));
  return colocar(g, o);
}
export function silla(o = {}) {
  const g = new THREE.Group(), m = mat("#ffffff", { mapa: texMadera([1, 1], o.color ?? "#8a5a3c") });
  g.add(bloque(1.2, 0.15, 1.2, m, 0, 1.3, 0)); g.add(bloque(1.2, 1.4, 0.15, m, 0, 2.0, -0.55));
  for (const x of [-1, 1]) for (const z of [-1, 1]) g.add(bloque(0.14, 1.3, 0.14, m, x * 0.5, 0.65, z * 0.5));
  g.asiento = [0, 1.35, 0];
  return colocar(g, o);
}
export function sombrilla(o = {}) {
  const g = new THREE.Group(), [a, b] = o.colores ?? ["#e8473b", "#ffffff"];
  g.add(cilindro(0.08, 0.08, 4.6, mat("#e8e8e8", { metal: 0.4 }), 0, 2.3, 0, 6));
  for (let i = 0; i < 8; i++) { const p = new THREE.Mesh(geo("gajo", () => new THREE.ConeGeometry(2.6, 1.0, 8, 1, true, 0, Math.PI / 4)), mat(i % 2 ? b : a, { doble: true, rugoso: 0.8 })); p.position.y = 4.6; p.rotation.y = (i * Math.PI) / 4; p.castShadow = true; g.add(p); }
  return colocar(g, o);
}
// Farol. o: { luz (enciende una luz de verdad), alto, doble, fuerza, alcance }
export function farol(o = {}) {
  const g = new THREE.Group(), H = o.alto ?? 7, hierro = mat("#2a2d33", { metal: 0.5, rugoso: 0.45 });
  g.add(cilindro(0.18, 0.25, H, hierro, 0, H / 2, 0, 8)); g.add(cilindro(0.45, 0.55, 0.4, hierro, 0, 0.2, 0, 8));
  if (o.doble) g.add(bloque(2.0, 0.12, 0.12, hierro, 0, H - 0.3, 0));
  for (const s of o.doble ? [-1, 1] : [0]) {
    const x = s * 1.0;
    const lampara = bloque(0.7, 0.9, 0.7, mat("#fff3c4", { emite: o.luz ? 2.2 : 0.4, colorEmite: "#ffd98a" }), x, H - 0.85, 0, 0.1); lampara.castShadow = false; g.add(lampara);
    g.add(bloque(0.9, 0.2, 0.9, hierro, x, H - 0.3, 0));
    if (o.luz) { const l = new THREE.PointLight("#ffd28a", o.fuerza ?? 18, o.alcance ?? 16, 2); l.position.set(x, H - 1.2, 0); g.add(l); }
  }
  return colocar(g, o);
}
// Fuente con agua que sube y cae: g.agua(t) la anima. o: { radio }
export function fuente(o = {}) {
  const R = o.radio ?? 4, g = new THREE.Group(), piedra = mat("#ffffff", { mapa: texPiedra([3, 1], "#b8b2aa"), rugoso: 0.9 });
  g.add(cilindro(R, R + 0.2, 1.0, piedra, 0, 0.5, 0, 12));
  const tx = texAgua([2, 2]).clone(); tx.needsUpdate = true;
  const aguaM = new THREE.MeshStandardMaterial({ color: "#9fdcff", roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.88, map: tx });
  g.add(cilindro(R - 0.3, R - 0.3, 0.1, aguaM, 0, 0.85, 0, 24));
  g.add(cilindro(0.5, 0.7, 2.6, piedra, 0, 1.3, 0, 10)); g.add(cilindro(1.6, 1.0, 0.4, piedra, 0, 2.7, 0, 12));
  g.add(cilindro(0.3, 0.4, 1.2, piedra, 0, 3.4, 0, 8)); g.add(cilindro(0.8, 0.5, 0.3, piedra, 0, 4.1, 0, 10));
  const brillo = new THREE.MeshStandardMaterial({ color: "#d8f2ff", transparent: true, opacity: 0.75, emissive: "#9fd8ff", emissiveIntensity: 0.35 });
  const chorro = new THREE.Mesh(geo("chorro", () => new THREE.CylinderGeometry(0.08, 0.25, 1.6, 8, 1, true)), brillo); chorro.position.y = 5.0; g.add(chorro);
  const gotas = [];
  for (let i = 0; i < 24; i++) { const d = esfera(0.09, brillo, 0, 0, 0, 0); d.castShadow = false; g.add(d); gotas.push(d); }
  g.agua = (t) => {
    tx.offset.set(t * 0.03, t * 0.02); chorro.scale.y = 1 + 0.12 * Math.sin(t * 9);
    gotas.forEach((d, i) => { const a = (i / gotas.length) * Math.PI * 2, u = (t * 0.9 + i * 0.137) % 1, rr = 0.4 + u * 1.4; d.position.set(Math.cos(a) * rr, 5.6 + 1.2 * u - 3.2 * u * u, Math.sin(a) * rr); });
  };
  return colocar(g, o);
}
export function pozo(o = {}) {
  const g = new THREE.Group(), piedra = mat("#ffffff", { mapa: texPiedra([3, 1]) }), madera = mat("#ffffff", { mapa: texMadera() });
  g.add(cilindro(2, 2.1, 2, piedra, 0, 1, 0, 14)); g.add(cilindro(1.6, 1.6, 0.1, "#0d1a22", 0, 1.9, 0, 14));
  for (const s of [-1, 1]) g.add(bloque(0.3, 3.4, 0.3, madera, s * 1.9, 3.2, 0));
  g.add(bloque(5, 0.2, 3, mat("#ffffff", { mapa: texTejas([2, 1]) }), 0, 5.2, 0));
  const eje = cilindro(0.15, 0.15, 3.8, madera, 0, 4.2, 0, 8); eje.rotation.z = Math.PI / 2; g.add(eje);
  g.add(cilindro(0.35, 0.3, 0.6, madera, 0, 3.4, 0, 8));
  return colocar(g, o);
}
// Escalera recta (sube hacia -z). o: { escalones, ancho, alto (de cada escalón), fondo (de cada escalón), color, mapa, barandal }
export function escalera(o = {}) {
  const n = o.escalones ?? 6, W = o.ancho ?? 6, h = o.alto ?? 0.6, d = o.fondo ?? 1.0, g = new THREE.Group(), m = mat(o.mapa ? "#ffffff" : o.color ?? "#b8b2aa", { mapa: o.mapa });
  for (let i = 0; i < n; i++) g.add(bloque(W, h * (i + 1), d, m, 0, (h * (i + 1)) / 2, -i * d));
  if (o.barandal) {
    const hierro = mat("#2a2d33", { metal: 0.5 });
    for (const s of [-1, 1]) {
      const b = bloque(0.15, 0.15, Math.hypot(n * d, n * h), hierro, s * (W / 2 - 0.1), n * h / 2 + 2.2, -(n - 1) * d / 2); b.rotation.x = Math.atan2(n * h, n * d); g.add(b);
      for (let i = 0; i < n; i += 2) g.add(bloque(0.1, 2.2, 0.1, hierro, s * (W / 2 - 0.1), h * (i + 1) + 1.1, -i * d));
    }
  }
  g.altura = n * h; g.paso = [h, d];
  return colocar(g, o);
}
export function valla(o = {}) {
  const g = new THREE.Group(), L = o.largo ?? 10, m = mat(o.color ?? "#f4f4f2");
  for (let x = -L / 2; x <= L / 2 + 0.01; x += 1.2) g.add(bloque(0.25, 1.6, 0.2, m, x, 0.8, 0));
  for (const y of [0.6, 1.2]) g.add(bloque(L, 0.18, 0.12, m, 0, y, 0.12));
  return colocar(g, o);
}
export function seto(o = {}) { return colocar(grupo(bloque(o.largo ?? 8, o.alto ?? 1.6, 1.2, mat("#3f8a3a", { plano: true }), 0, (o.alto ?? 1.6) / 2, 0, 0.3)), o); }
export function buzon(o = {}) { const g = new THREE.Group(); g.add(bloque(0.15, 2.4, 0.15, "#2a2d33", 0, 1.2, 0)); g.add(bloque(0.9, 0.7, 1.3, mat(o.color ?? "#2f5f8f", { metal: 0.3 }), 0, 2.6, 0, 0.2)); return colocar(g, o); }
export function hidrante(o = {}) { const g = new THREE.Group(), m = mat("#d1453b", { metal: 0.3 }); g.add(cilindro(0.35, 0.4, 1.2, m, 0, 0.6, 0, 10)); g.add(esfera(0.38, m, 0, 1.25, 0, 1)); const t = cilindro(0.15, 0.15, 1.0, m, 0, 0.8, 0, 8); t.rotation.z = Math.PI / 2; g.add(t); return colocar(g, o); }
export function basurero(o = {}) { const g = new THREE.Group(); g.add(cilindro(0.6, 0.5, 1.6, mat(o.color ?? "#3f7f4a", { metal: 0.2 }), 0, 0.8, 0, 12)); g.add(cilindro(0.65, 0.65, 0.15, "#2a2d33", 0, 1.65, 0, 12)); return colocar(g, o); }
export function cono(o = {}) { const g = new THREE.Group(); g.add(bloque(1, 0.1, 1, "#e8853d", 0, 0.05, 0)); const c = sombra(new THREE.Mesh(geo("conoTr", () => new THREE.ConeGeometry(0.4, 1.4, 12)), mat("#e8853d"))); c.position.y = 0.75; g.add(c); g.add(cilindro(0.25, 0.3, 0.25, mat("#ffffff", { emite: 0.2 }), 0, 0.8, 0, 12)); return colocar(g, o); }
// Semáforo. o: { luz: "rojo" | "amarillo" | "verde" }
export function semaforo(o = {}) {
  const g = new THREE.Group(), n = mat("#2a2d33", { metal: 0.4 }); g.add(cilindro(0.15, 0.18, 6, n, 0, 3, 0, 8)); g.add(bloque(0.8, 2.2, 0.7, n, 0, 6.6, 0, 0.12));
  const l = o.luz ?? "verde";
  for (const [k, c, y] of [["rojo", "#ff3030", 7.3], ["amarillo", "#ffc030", 6.6], ["verde", "#30ff70", 5.9]]) g.add(esfera(0.24, mat(c, { emite: l === k ? 2.5 : 0.08 }), 0, y, 0.38, 1));
  return colocar(g, o);
}
// Letrero de pared o sobre poste. o: { texto, ancho, alto, fondo, tinta, poste, altoPoste, brillo }
export function letrero(o = {}) {
  const W = o.ancho ?? 4, H = o.alto ?? 1.4, g = new THREE.Group();
  const m = letreroMat(o.texto ?? "", { fondo: o.fondo ?? "#2b2f3a", tinta: o.tinta ?? "#ffffff", ancho: 512, alto: Math.max(32, Math.round(512 * H / W)) }, o.brillo ?? 0.15);
  const y = o.poste ? (o.altoPoste ?? 4) : H / 2, gris = mat("#444");
  g.add(bloque(W, H, 0.2, [gris, gris, gris, gris, m, gris], 0, y, 0));
  if (o.poste) for (const s of (W > 3 ? [-1, 1] : [0])) g.add(cilindro(0.1, 0.1, y - H / 2, "#2a2d33", s * W * 0.35, (y - H / 2) / 2, 0, 6));
  return colocar(g, o);
}
export function puesto(o = {}) {
  const g = new THREE.Group(), [a, b] = o.colores ?? ["#3f7fd6", "#ffffff"], madera = mat("#ffffff", { mapa: texMadera() });
  g.add(bloque(5, 2, 2.4, madera, 0, 1, 0)); for (const x of [-1, 1]) for (const z of [-1, 1]) g.add(bloque(0.2, 4.4, 0.2, madera, x * 2.4, 2.2, z * 1.1));
  for (let i = 0; i < 6; i++) g.add(bloque(0.9, 0.15, 3, i % 2 ? b : a, -2.7 + (i + 0.5) * 0.9, 4.5, 0));
  const r = azar(o.semilla ?? 3); for (let i = 0; i < 10; i++) g.add(esfera(0.3, elige(r, ["#e8473b", "#f2c94c", "#4caf50", "#e8853d"]), -2 + (i % 5), 2.3, -0.5 + Math.floor(i / 5) * 0.8, 0));
  return colocar(g, o);
}
// Juegos del parque.
export function columpio(o = {}) {
  const g = new THREE.Group(), m = mat(o.color ?? "#d1453b", { metal: 0.3 });
  for (const s of [-1, 1]) { const a = bloque(0.2, 5.5, 0.2, m, s * 3, 2.6, -1); a.rotation.x = 0.35; g.add(a); const b = bloque(0.2, 5.5, 0.2, m, s * 3, 2.6, 1); b.rotation.x = -0.35; g.add(b); }
  g.add(bloque(6.4, 0.25, 0.25, m, 0, 5.1, 0));
  const as = new THREE.Group(); as.position.y = 5.0;
  for (const x of [-1.4, 1.4]) { as.add(bloque(0.05, 3.6, 0.05, "#888888", x - 0.35, -1.8, 0)); as.add(bloque(0.05, 3.6, 0.05, "#888888", x + 0.35, -1.8, 0)); as.add(bloque(1.0, 0.12, 0.5, "#2a2d33", x, -3.6, 0)); }
  g.add(as); g.mecer = (t) => { as.rotation.x = Math.sin(t * 2) * 0.5; };
  return colocar(g, o);
}
export function tobogan(o = {}) {
  const g = new THREE.Group(); g.add(escalera({ escalones: 6, ancho: 1.6, alto: 0.6, fondo: 0.5, color: "#3f7fd6" }));
  g.add(bloque(2, 0.2, 2, "#3f7fd6", 0, 3.6, -3));
  const r = bloque(1.6, 0.15, 6, mat(o.color ?? "#f2c94c", { rugoso: 0.4 }), 0, 1.9, -6.4); r.rotation.x = -0.55; g.add(r);
  return colocar(g, o);
}

// ── interiores ────────────────────────────────────────────────────────────────────────────────────
export function cama(o = {}) { const g = new THREE.Group(), m = mat("#ffffff", { mapa: texMadera([1, 1], o.color ?? "#7a5236") }); g.add(bloque(4, 1.2, 7, m, 0, 0.6, 0)); g.add(bloque(3.8, 0.6, 6.8, "#f4f4f4", 0, 1.5, 0, 0.2)); g.add(bloque(3.8, 0.5, 4.6, o.cobija ?? "#3f7fd6", 0, 1.75, 1.0, 0.2)); g.add(bloque(2.4, 0.5, 1.2, "#ffffff", 0, 1.95, -2.6, 0.25)); g.add(bloque(4, 3.2, 0.4, m, 0, 1.6, -3.5)); return colocar(g, o); }
export function sofa(o = {}) { const g = new THREE.Group(), m = mat(o.color ?? "#8e5bd6", { rugoso: 0.95 }); g.add(bloque(6, 1.2, 2.6, m, 0, 0.9, 0, 0.3)); g.add(bloque(6, 2.2, 0.8, m, 0, 1.9, -1.1, 0.3)); for (const s of [-1, 1]) g.add(bloque(0.8, 1.8, 2.6, m, s * 3.1, 1.3, 0, 0.3)); for (const s of [-1, 1]) g.add(bloque(2.6, 0.5, 2.0, m, s * 1.35, 1.7, 0.2, 0.25)); g.asiento = [0, 1.75, 0.2]; return colocar(g, o); }
export function television(o = {}) { const g = new THREE.Group(); g.add(bloque(5, 3, 0.25, "#111111", 0, 3.5, 0, 0.1)); const p = new THREE.MeshStandardMaterial({ color: "#000000", emissive: new THREE.Color(o.color ?? "#3a8fd6"), emissiveIntensity: (o.encendida ?? true) ? 1.2 : 0 }); g.add(bloque(4.7, 2.7, 0.05, p, 0, 3.5, 0.14)); g.add(bloque(3, 1.6, 1.4, mat("#ffffff", { mapa: texMadera() }), 0, 0.8, 0)); g.pantalla = p; return colocar(g, o); }
export function estante(o = {}) { const g = new THREE.Group(), m = mat("#ffffff", { mapa: texMadera() }), r = azar(o.semilla ?? 4); for (let i = 0; i < 4; i++) g.add(bloque(4, 0.2, 1.4, m, 0, 0.1 + i * 1.6, 0)); for (const s of [-1, 1]) g.add(bloque(0.2, 5, 1.4, m, s * 2, 2.5, 0)); for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) if (r() < 0.8) g.add(bloque(0.35, 1.0, 1, elige(r, ["#d1453b", "#3f7fd6", "#4caf50", "#f2c94c", "#8e5bd6"]), -1.6 + j * 0.55, 0.7 + i * 1.6, 0)); return colocar(g, o); }
export function lampara(o = {}) { const g = new THREE.Group(); g.add(cilindro(0.5, 0.6, 0.2, "#333333", 0, 0.1, 0, 12)); g.add(cilindro(0.06, 0.06, 4, "#333333", 0, 2, 0, 6)); g.add(cilindro(0.5, 0.9, 1.0, mat("#fff3c4", { emite: 1, colorEmite: "#ffd98a" }), 0, 4.2, 0, 14)); if (o.luz ?? true) { const l = new THREE.PointLight("#ffd28a", 10, 14, 2); l.position.y = 3.8; g.add(l); } return colocar(g, o); }
// Puerta con bisagra: g.abrir(u) (0 cerrada – 1 abierta).
export function puerta(o = {}) { const g = new THREE.Group(), hoja = new THREE.Group(), madera = mat("#ffffff", { mapa: texMadera([1, 2], o.color ?? "#7a4a2a") }); hoja.add(bloque(2.4, 4.6, 0.25, madera, 1.2, 2.3, 0)); hoja.add(bloque(0.2, 0.2, 0.3, mat("#f2c94c", { metal: 0.8 }), 2.1, 2.2, 0.15)); hoja.position.x = -1.2; g.add(hoja); g.add(bloque(2.8, 0.3, 0.4, "#5a3a20", 0, 4.75, 0)); for (const s of [-1, 1]) g.add(bloque(0.2, 4.8, 0.4, "#5a3a20", s * 1.3, 2.4, 0)); g.abrir = (u) => { hoja.rotation.y = -u * 1.6; }; return colocar(g, o); }
// Cuarto: piso, pared del fondo y paredes laterales (el frente queda abierto para la cámara).
// o: { ancho, fondo, alto, pared, piso: "madera" | "baldosa", techo, ventana, noche }
export function cuarto(o = {}) {
  const W = o.ancho ?? 20, D = o.fondo ?? 16, H = o.alto ?? 9, g = new THREE.Group();
  const pared = mat(o.pared ?? "#cfe0ef", { rugoso: 0.95 });
  const piso = o.piso === "baldosa" ? mat("#e9e4da", { rugoso: 0.6 }) : mat("#ffffff", { mapa: texMadera([4, 4], "#b98a5e") });
  g.add(bloque(W, 0.2, D, piso, 0, -0.1, 0)); g.add(bloque(W, H, 0.3, pared, 0, H / 2, -D / 2)); g.add(bloque(0.3, H, D, pared, -W / 2, H / 2, 0)); g.add(bloque(0.3, H, D, pared, W / 2, H / 2, 0));
  if (o.techo) g.add(bloque(W, 0.3, D, "#f4f4f2", 0, H, 0));
  g.add(bloque(W, 0.5, 0.35, "#ffffff", 0, 0.25, -D / 2 + 0.2));
  if (o.ventana ?? true) { g.add(bloque(5, 4, 0.35, "#ffffff", 2, H * 0.55, -D / 2 + 0.05)); g.add(bloque(4.4, 3.4, 0.4, mat(o.noche ? "#1a2a4a" : "#bfe3ff", { emite: o.noche ? 0.2 : 0.6 }), 2, H * 0.55, -D / 2 + 0.06)); g.add(bloque(0.15, 3.4, 0.45, "#ffffff", 2, H * 0.55, -D / 2 + 0.1)); }
  return colocar(g, o);
}

// ── cosas sueltas ─────────────────────────────────────────────────────────────────────────────────
// Caja misteriosa con tapa. o: { material: "oro" | "plata" | "madera" | "negra" | color, lado, cinta }. g.abrir(u).
export function cajaMisterio(o = {}) {
  const tipos = { oro: ["#f2c94c", 0.8, 0.25, 0.25], plata: ["#d0d4da", 0.85, 0.25, 0.05], madera: ["#a66f43", 0, 0.85, 0], negra: ["#1a1a20", 0.3, 0.35, 0] };
  const T = tipos[o.material ?? "oro"] || [o.material, 0.2, 0.5, 0];
  const L = o.lado ?? 1.5, g = new THREE.Group();
  const m = o.material === "madera" ? mat("#ffffff", { mapa: texMadera([1, 1], T[0]) }) : mat(T[0], { metal: T[1], rugoso: T[2], emite: T[3], colorEmite: T[0] });
  g.add(bloque(L, L * 0.8, L, m, 0, L * 0.4, 0, L * 0.06));
  const cinta = mat(o.cinta ?? (o.material === "negra" ? "#6a2ad6" : "#d1453b"), { emite: o.material === "negra" ? 0.6 : 0 });
  g.add(bloque(L * 0.18, L * 0.82, L * 1.02, cinta, 0, L * 0.4, 0)); g.add(bloque(L * 1.02, L * 0.82, L * 0.18, cinta, 0, L * 0.4, 0));
  const tapa = new THREE.Group(); tapa.position.set(0, L * 0.8, -L / 2); g.add(tapa);
  tapa.add(bloque(L * 1.08, L * 0.22, L * 1.08, m, 0, L * 0.11, L / 2, L * 0.05)); tapa.add(bloque(L * 0.2, L * 0.24, L * 1.1, cinta, 0, L * 0.11, L / 2)); tapa.add(esfera(L * 0.14, cinta, 0, L * 0.3, L / 2, 1));
  g.abrir = (u) => { tapa.rotation.x = -u * 1.9; };
  return colocar(g, o);
}
export function llave(o = {}) { const g = new THREE.Group(), m = mat(o.color ?? "#f2c94c", { metal: 0.9, rugoso: 0.2, emite: o.brillo ?? 0.2 }); const ar = sombra(new THREE.Mesh(geo("aro", () => new THREE.TorusGeometry(0.35, 0.1, 8, 20)), m)); ar.position.y = 1.2; g.add(ar); g.add(bloque(0.14, 1.4, 0.14, m, 0, 0.3, 0)); g.add(bloque(0.35, 0.14, 0.14, m, 0.17, -0.2, 0)); g.add(bloque(0.25, 0.14, 0.14, m, 0.12, 0.1, 0)); return colocar(g, o); }
export function globo(o = {}) { const g = new THREE.Group(), b = esfera(0.8, mat(o.color ?? "#e8473b", { rugoso: 0.2 }), 0, 0, 0, 2); b.scale.y = 1.2; g.add(b); g.add(cilindro(0.01, 0.01, 3, "#dddddd", 0, -2.4, 0, 3)); return colocar(g, o); }
export function moneda(o = {}) { const c = cilindro(0.5, 0.5, 0.1, mat("#f2c94c", { metal: 0.9, rugoso: 0.2, emite: 0.2 }), 0, 0, 0, 20); c.rotation.x = Math.PI / 2; return colocar(grupo(c), o); }
