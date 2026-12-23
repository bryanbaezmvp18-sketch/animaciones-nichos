// Lo que comparten los planos: la ciudad de bloques, los sitios (hospital, casas, plaza, cuarto, muralla, sala), los
// personajes y el acabado de cine.
import * as k from "#kit";
import { v } from "#voz";
import { createCanvas } from "@napi-rs/canvas";

export const f = (n) => v.frase(n);
export const ap = (t, a, b) => k.suave(k.tramo(t, a, b));
export const en = (t, a, b) => k.entra(k.tramo(t, a, b));

// El parpadeo de un muñeco: cierra los ojos un instante cada 3 s más o menos.
export function parpadeo(t, sem = 1) {
  const per = 2.7 + (sem % 5) * 0.37, x = ((t + sem * 1.31) % per + per) % per;
  return x < 0.13 ? Math.sin((x / 0.13) * Math.PI) : 0;
}

// El acabado de cine de todos los planos.
export function acabado(g, t, { bloom = 0.32, vineta = 0.55, grano = 0.05, color = null } = {}) {
  if (color) { g.save(); g.globalCompositeOperation = "soft-light"; g.fillStyle = color; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  k.bloom(g, bloom);
  k.vineta(g, vineta);
  k.grano(g, t, grano);
}

// Un brillo en un punto del mundo.
export function brilloEn(g, cam, P, radio, color, al = 1) {
  const p = k.punto3d(cam, P);
  if (!p) return null;
  k.brillo(g, p.x, p.y, Math.min(2400, (k.F * radio) / p.z), color, al);
  return p;
}

// ── personajes ───────────────────────────────────────────────────────────────────────────────────────
export const R = k.ROPAS;
export const prota = (l, o) => k.muneco(l, { ropa: R.protagonista, ...o });
export const madre = (l, o) => k.muneco(l, { ropa: R.madre, ...o });
export const alcalde = (l, o) => k.muneco(l, { ropa: R.alcalde, ...o });
export const guardia = (l, o) => k.muneco(l, { ropa: R.guardia, ...o });

// ── la ciudad ────────────────────────────────────────────────────────────────────────────────────────
const PASTEL = ["#e7d3b0", "#cfdbe8", "#efb9a6", "#bcd9b4", "#f1e3a3", "#c9c0e6", "#e9c7d8", "#b7d4d9"];
const cruzRoja = (g) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, 100, 100); g.fillStyle = "#e12b2b"; g.fillRect(38, 12, 24, 76); g.fillRect(12, 38, 76, 24); };
export const HOSPITAL = [0, 0, -150];
export const PANTALLA = { pos: [-17.5, 58, -40], ancho: 34, alto: 22 }; // en la cara de la avenida del rascacielos

// Una ciudad entera de bloques: una avenida a lo largo de z (x entre -14 y 14), manzanas a los lados.
// o: { semilla, radio (manzanas a cada lado), esc, centro, noche (más ventanas encendidas), hospital, rascacielos }
export function ciudad({ semilla = 3, radio = 6, esc = 1, centro = [0, 0, 0], noche = 0, hospital = true, rascacielos = true, faros = false, simple = false } = {}) {
  const l = [], r = k.azar(semilla), celda = 40 * esc, faroles = [];
  for (let gx = -radio; gx <= radio; gx++) for (let gz = -radio - 2; gz <= radio; gz++) {
    if (gx === 0) continue;
    if (rascacielos && gx === -1 && gz === -1) continue;
    const n = r() < 0.35 ? 2 : 1;
    for (let q = 0; q < n; q++) {
      const w = (n === 2 ? 13 : 24) * esc, d = 24 * esc;
      const lejos = Math.hypot(gx, gz) / radio;
      const h = (14 + r() * 40 + (1 - lejos) * 26 * r()) * esc;
      const x = centro[0] + gx * celda + (n === 2 ? (q ? 7 : -7) * esc : 0), z = centro[2] + gz * celda;
      k.edificio(l, { pos: [x, centro[1], z], tam: [w, h, d], color: PASTEL[Math.floor(r() * PASTEL.length)], techo: "#7d838f", teja: simple ? 0 : 3.2 * esc, ventanas: { semilla: gx * 31 + gz * 7 + q, encendidas: 0.18 + noche * 0.5, marco: "#4a5060", vidrio: noche ? "#33445e" : "#a9d4f2" } });
      if (faros && r() < 0.5) faroles.push([x, centro[1] + h + 1.2 * esc, z]);
    }
  }
  if (rascacielos) {
    const x = centro[0] - celda, z = centro[2] - celda;
    k.edificio(l, { pos: [x, centro[1], z], tam: [30 * esc, 90 * esc, 30 * esc], color: "#9fb3c8", techo: "#59606c", teja: simple ? 0 : 3.2 * esc, ventanas: { semilla: 999, encendidas: 0.2 + noche * 0.5, marco: "#3d4552", vidrio: noche ? "#2c3a52" : "#8fc4ea" } });
  }
  if (hospital) {
    const [x, , z] = [centro[0] + HOSPITAL[0] * esc, 0, centro[2] + HOSPITAL[2] * esc];
    k.edificio(l, { pos: [x, centro[1], z], tam: [56 * esc, 26 * esc, 30 * esc], color: "#f4f6f8", techo: "#c9d0d8", teja: simple ? 0 : 3.2 * esc, ventanas: { semilla: 5, encendidas: 0.3 + noche * 0.5, marco: "#7a8a9c", vidrio: noche ? "#33445e" : "#bfe2f7" } });
    k.caja(l, { pos: [x, centro[1] + 33 * esc, z + 4 * esc], tam: [12 * esc, 12 * esc, 1.2 * esc], color: "#ffffff", emite: 0.5, deco: { frente: cruzRoja, atras: cruzRoja } });
    k.caja(l, { pos: [x, centro[1] + 27.5 * esc, z + 4 * esc], tam: [1.2 * esc, 3 * esc, 1.2 * esc], color: "#9aa3ad" });
  }
  return { cajas: l, faroles };
}

// ── la guardería del hospital ───────────────────────────────────────────────────────────────────────
const azulejo = (g) => { g.strokeStyle = "rgba(120,150,170,0.25)"; g.lineWidth = 1.2; for (let i = 0; i <= 100; i += 25) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 100); g.moveTo(0, i); g.lineTo(100, i); g.stroke(); } };
const ventanal = (g) => { g.fillStyle = "#cfe9fb"; g.fillRect(8, 10, 84, 70); g.fillStyle = "#ffffff"; g.fillRect(48, 10, 4, 70); g.fillRect(8, 43, 84, 4); g.fillStyle = "rgba(255,255,255,0.5)"; g.fillRect(12, 14, 26, 62); };
export const CUNAS = [[-9, 0, -4], [0, 0, -4], [9, 0, -4], [-9, 0, 6], [0, 0, 6], [9, 0, 6]];
export const MATERIAL_CUNA = ["oro", "plata", "madera", "plata", "madera", "oro"];
export function guarderia() {
  const l = [];
  k.caja(l, { pos: [0, 12, -14], tam: [44, 24, 1], color: "#e8f1f6", teja: 6, deco: { frente: azulejo } });
  k.caja(l, { pos: [0, 12, -13.4], tam: [18, 9, 0.3], color: "#ffffff", deco: { frente: ventanal } });
  k.caja(l, { pos: [-22, 12, 4], tam: [1, 24, 40], color: "#dfeaf1", teja: 6, deco: { der: azulejo } });
  k.caja(l, { pos: [22, 12, 4], tam: [1, 24, 40], color: "#dfeaf1", teja: 6, deco: { izq: azulejo } });
  CUNAS.forEach(([x, , z]) => {
    k.caja(l, { pos: [x, 2.2, z], tam: [5.4, 0.5, 3.2], color: "#ffffff" });          // colchón
    k.caja(l, { pos: [x, 1.0, z], tam: [5.8, 2, 3.6], color: "#f3d9b8" });            // base
    for (const s of [-1, 1]) k.caja(l, { pos: [x, 2.75, z + s * 1.8], tam: [5.8, 0.7, 0.25], color: "#f7e7d2" });
    for (const s of [-1, 1]) k.caja(l, { pos: [x + s * 2.9, 3.2, z], tam: [0.25, 1.6, 3.6], color: "#f7e7d2" });
  });
  return l;
}

// ── las tres casas: rica, común y pobre, en fila ─────────────────────────────────────────────────────
export const CASAS = { rica: -46, comun: 0, pobre: 46 };
const puertaMadera = (g) => { g.fillStyle = "#6b4526"; g.fillRect(30, 30, 40, 70); g.fillStyle = "#e8c96a"; g.beginPath(); g.arc(62, 66, 3, 0, Math.PI * 2); g.fill(); };
const tablas = (g) => { g.strokeStyle = "rgba(60,35,15,0.45)"; g.lineWidth = 2.5; for (let y = 12; y < 100; y += 14) { g.beginPath(); g.moveTo(0, y); g.lineTo(100, y + 2); g.stroke(); } g.fillStyle = "rgba(40,25,10,0.5)"; g.fillRect(64, 20, 10, 8); };
export function casas() {
  const l = [];
  // rica: mansión blanca con columnas y techo dorado
  const xr = CASAS.rica;
  k.caja(l, { pos: [xr, 0.5, -2], tam: [34, 1, 22], color: "#e9e2d0" });
  k.edificio(l, { pos: [xr, 1, -10], tam: [30, 16, 12], color: "#fbf6ea", techo: "#d8b45a", teja: 3.4, ventanas: { semilla: 71, encendidas: 0.5, marco: "#c9a44a", vidrio: "#bfe2f7" } });
  k.caja(l, { pos: [xr, 18, -10], tam: [32, 2.5, 14], color: "#f2c94c", emite: 0.15 });
  for (let i = -2; i <= 2; i++) k.caja(l, { pos: [xr + i * 6, 8, -3.2], tam: [1.4, 14, 1.4], color: "#ffffff" });
  k.caja(l, { pos: [xr, 15.5, -3.2], tam: [28, 1.2, 2], color: "#ffffff" });
  // común: casa de dos pisos
  const xc = CASAS.comun;
  k.edificio(l, { pos: [xc, 0, -10], tam: [20, 13, 12], color: "#cfdbe8", techo: "#8b5a3c", teja: 3.3, ventanas: { semilla: 72, encendidas: 0.3 } });
  k.caja(l, { pos: [xc, 14.2, -10], tam: [22, 2.4, 14], color: "#b4553b" });
  k.caja(l, { pos: [xc, 0.25, -2], tam: [16, 0.5, 6], color: "#a7b3a0" });
  // pobre: choza de tablas con techo de lámina
  const xp = CASAS.pobre;
  k.caja(l, { pos: [xp, 5, -9], tam: [14, 10, 10], color: "#8a6a48", teja: 0, deco: { frente: tablas, der: tablas, izq: tablas } });
  k.caja(l, { pos: [xp, 3.5, -3.95], tam: [5, 7, 0.2], color: "#6b4526", deco: { frente: puertaMadera } });
  k.caja(l, { pos: [xp, 10.6, -9], tam: [16, 0.6, 12], color: "#9aa3ad", M: k.rotZ(0.06) });
  k.caja(l, { pos: [xp + 6, 1.2, -1], tam: [2.4, 2.4, 2.4], color: "#7a5a38" });
  // la calle que las une
  k.caja(l, { pos: [0, 0.05, 6], tam: [160, 0.1, 8], color: "#6e737c", sombra: false, borde: false });
  return l;
}

// ── la plaza del cumpleaños ─────────────────────────────────────────────────────────────────────────
export function plaza() {
  const l = [];
  k.caja(l, { pos: [0, 0.8, 0], tam: [40, 1.6, 14], color: "#3a6fd6" });               // escenario
  k.caja(l, { pos: [0, 0.81, 4], tam: [40, 1.62, 0.6], color: "#f2c94c", borde: false });
  k.caja(l, { pos: [0, 12, -8], tam: [40, 22, 1], color: "#5b3fa8" });                  // fondo
  const tiraLuces = (g) => { for (let i = 0; i < 10; i++) { g.fillStyle = ["#ff5a5a", "#ffd45a", "#5ad1ff", "#9bff6a"][i % 4]; g.beginPath(); g.arc(5 + i * 10, 50, 4, 0, Math.PI * 2); g.fill(); } };
  k.caja(l, { pos: [0, 20, -7.4], tam: [38, 2, 0.2], color: "#2a2f45", emite: 1, deco: { frente: tiraLuces }, borde: false });
  const cartel = (g) => { g.fillStyle = "#ffd45a"; g.font = "900 34px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("¡18 AÑOS!", 50, 52); };
  k.caja(l, { pos: [0, 15, -7.3], tam: [20, 5, 0.3], color: "#c8202b", emite: 0.4, deco: { frente: cartel } });
  // globos (cubos) atados
  const r = k.azar(8);
  for (let i = 0; i < 9; i++) {
    const x = -18 + i * 4.5, y = 6 + r() * 6, col = ["#ff5a5a", "#ffd45a", "#5ad1ff", "#9bff6a", "#d58cff"][i % 5];
    k.caja(l, { pos: [x, y, -6.5], tam: [2, 2.4, 2], color: col, emite: 0.15 });
    k.caja(l, { pos: [x, y - 2.6, -6.5], tam: [0.1, 2.8, 0.1], color: "#dddddd", sombra: false, borde: false });
  }
  return l;
}

// ── el cuarto del protagonista ───────────────────────────────────────────────────────────────────────
const tablasPiso = (g) => { g.strokeStyle = "rgba(60,35,15,0.3)"; g.lineWidth = 1.5; for (let x = 0; x <= 100; x += 20) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 100); g.stroke(); } };
const papel = (g) => { g.fillStyle = "rgba(255,255,255,0.12)"; for (let x = 6; x < 100; x += 16) g.fillRect(x, 0, 5, 100); };
const ventanaNoche = (luna) => (g) => {
  g.fillStyle = "#e8e0cc"; g.fillRect(0, 0, 100, 100);
  const gr = g.createLinearGradient(0, 8, 0, 92); gr.addColorStop(0, luna ? "#0b1230" : "#7ec0f0"); gr.addColorStop(1, luna ? "#26355f" : "#d6ecfb");
  g.fillStyle = gr; g.fillRect(8, 8, 84, 84);
  if (luna) { g.fillStyle = "#fff6d8"; g.beginPath(); g.arc(66, 32, 12, 0, Math.PI * 2); g.fill(); g.fillStyle = "#ffffff"; for (const [x, y] of [[20, 20], [36, 50], [24, 70], [80, 64], [52, 18]]) g.fillRect(x, y, 2, 2); }
  g.fillStyle = "#e8e0cc"; g.fillRect(48, 8, 4, 84); g.fillRect(8, 48, 84, 4);
};
export const CAMA = [-6, 0, -3];
export const MESITA = [3.2, 0, -6.5];
export function cuarto({ noche = false } = {}) {
  const l = [];
  const pared = noche ? "#4a5a8a" : "#9cc3e6";
  k.caja(l, { pos: [0, 9, -9.5], tam: [30, 18, 1], color: pared, teja: 5, deco: { frente: papel } });
  k.caja(l, { pos: [-15, 9, 2], tam: [1, 18, 24], color: pared, teja: 5, deco: { der: papel } });
  k.caja(l, { pos: [15, 9, 2], tam: [1, 18, 24], color: pared, teja: 5, deco: { izq: papel } });
  k.caja(l, { pos: [-1, 9.5, -8.95], tam: [7, 7, 0.2], color: "#e8e0cc", emite: noche ? 0.5 : 0.3, deco: { frente: ventanaNoche(noche) } });
  // cama
  k.caja(l, { pos: [CAMA[0], 1.0, CAMA[2]], tam: [7, 2, 11], color: "#7a5236" });
  k.caja(l, { pos: [CAMA[0], 2.3, CAMA[2]], tam: [6.6, 0.8, 10.6], color: "#f4f4f4" });
  k.caja(l, { pos: [CAMA[0], 3.3, CAMA[2] - 5.6], tam: [7, 6.6, 0.6], color: "#7a5236" });
  k.caja(l, { pos: [CAMA[0], 2.95, CAMA[2] - 4.2], tam: [4.4, 0.6, 1.8], color: "#ffffff" });  // almohada
  // mesita
  k.caja(l, { pos: [MESITA[0], 1.6, MESITA[2]], tam: [3.6, 3.2, 3], color: "#8a5e3c" });
  // estante con trofeos y un póster
  k.caja(l, { pos: [9, 7, -8.6], tam: [8, 0.4, 1.6], color: "#8a5e3c" });
  k.caja(l, { pos: [7.5, 8, -8.6], tam: [0.9, 1.6, 0.9], color: "#f2c94c", emite: 0.2 });
  k.caja(l, { pos: [10, 7.9, -8.6], tam: [1.8, 1.4, 1.0], color: "#5ad1ff" });
  const poster = (g) => { g.fillStyle = "#ff6a3d"; g.fillRect(0, 0, 100, 100); g.fillStyle = "#1d1f26"; g.fillRect(30, 20, 40, 40); g.fillStyle = "#ffd45a"; g.fillRect(20, 70, 60, 12); };
  k.caja(l, { pos: [-12, 11, -8.95], tam: [4, 5.4, 0.2], color: "#ff6a3d", deco: { frente: poster } });
  return l;
}

// ── la muralla y su puerta ──────────────────────────────────────────────────────────────────────────
const piedras = (g, f) => {
  const r = k.azar(f.i * 13 + f.j * 71);
  g.strokeStyle = "rgba(20,20,30,0.35)"; g.lineWidth = 2;
  for (let y = 0; y < 100; y += 25) { g.beginPath(); g.moveTo(0, y); g.lineTo(100, y); g.stroke(); const o = (y / 25) % 2 ? 0 : 25; for (let x = o; x < 100; x += 50) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 25); g.stroke(); } }
  g.fillStyle = `rgba(0,0,0,${0.05 + r() * 0.08})`; g.fillRect(0, 0, 100, 100);
};
piedras.lejos = "#5d6170";
export const PUERTA = [0, 0, 0];
export function muralla({ abierta = 0 } = {}) {
  const l = [];
  k.caja(l, { pos: [-62, 90, -1], tam: [100, 180, 10], color: "#6b7080", teja: 10, deco: { frente: piedras } });
  k.caja(l, { pos: [62, 90, -1], tam: [100, 180, 10], color: "#6b7080", teja: 10, deco: { frente: piedras } });
  k.caja(l, { pos: [0, 103, -1], tam: [24, 154, 10], color: "#6b7080", teja: 10, deco: { frente: piedras } });
  // el marco de la puerta
  k.caja(l, { pos: [-12.5, 13, 4.2], tam: [1, 26, 1], color: "#3d424c" });
  k.caja(l, { pos: [12.5, 13, 4.2], tam: [1, 26, 1], color: "#3d424c" });
  k.caja(l, { pos: [0, 26.3, 4.2], tam: [26, 1, 1], color: "#3d424c" });
  // dos hojas metálicas que se abren hacia dentro
  const remaches = (g) => { g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(0, 48, 100, 4); g.fillStyle = "#c9ced8"; for (let x = 8; x < 100; x += 14) for (const y of [6, 94]) { g.beginPath(); g.arc(x, y, 2.5, 0, Math.PI * 2); g.fill(); } };
  const ang = abierta * 1.45;
  k.caja(l, { pos: [-12, 0, 3.6], M: k.rotY(ang), centro: [6, 13, 0], tam: [12, 26, 0.8], color: "#8d95a3", deco: { frente: remaches } });
  k.caja(l, { pos: [12, 0, 3.6], M: k.rotY(-ang), centro: [-6, 13, 0], tam: [12, 26, 0.8], color: "#8d95a3", deco: { frente: remaches } });
  const cerradura = (g) => { g.fillStyle = "#f2c94c"; g.fillRect(0, 0, 100, 100); g.fillStyle = "#1b1b1f"; g.beginPath(); g.arc(50, 38, 14, 0, Math.PI * 2); g.fill(); g.fillRect(43, 40, 14, 36); };
  k.caja(l, { pos: [0, 0, 4.1], M: k.rotY(ang), centro: [-0.8, 12, 0.2], tam: [1.4, 2, 0.3], color: "#f2c94c", emite: 0.3, deco: { frente: cerradura } });
  // lo que hay dentro: un resplandor azul (un plano emisivo detrás)
  k.caja(l, { pos: [0, 13, -4], tam: [24, 26, 0.5], color: "#a8e4ff", emite: 1, borde: false, sombra: false });
  return l;
}

// ── la sala gigante que controla las ciudades ──────────────────────────────────────────────────────
// Mesas en filas con ciudades en miniatura encima; pantallas azules en las paredes.
const datos = (sem) => (g) => {
  const r = k.azar(sem);
  g.fillStyle = "#04121f"; g.fillRect(0, 0, 100, 100);
  g.strokeStyle = "#28b8ff"; g.lineWidth = 1.5; g.strokeRect(4, 4, 92, 92);
  for (let i = 0; i < 9; i++) { g.fillStyle = r() < 0.2 ? "#ff3b3b" : "#5fd3ff"; g.fillRect(10, 12 + i * 9, 20 + r() * 60, 4); }
};
export const MESAS = [];
for (let i = -3; i <= 3; i++) for (let j = 0; j < 7; j++) MESAS.push([i * 30, 0, -j * 30]);
const ciudadesMini = MESAS.map(([x, , z], n) => ciudad({ semilla: 40 + n, radio: 2, esc: 0.14, centro: [x, 4.2, z], hospital: false, rascacielos: false, simple: true, noche: 1 }).cajas);
export function sala({ detalle = 3 } = {}) {
  const l = [];
  MESAS.forEach(([x, , z], n) => {
    k.caja(l, { pos: [x, 2, z], tam: [24, 4, 24], color: "#1b2433" });
    k.caja(l, { pos: [x, 4.1, z], tam: [23, 0.2, 23], color: "#0d4f7a", emite: 0.6, borde: false });
    if (Math.abs(x) <= 30 * detalle && -z <= 30 * detalle) l.push(...ciudadesMini[n]);
  });
  // pantallas en la pared del fondo y columnas
  for (let i = -4; i <= 4; i++) {
    k.caja(l, { pos: [i * 26, 40, -230], tam: [22, 14, 1], color: "#0a2a44", emite: 1, deco: { frente: datos(i + 50) }, sombra: false });
    k.caja(l, { pos: [i * 26, 22, -230], tam: [22, 14, 1], color: "#0a2a44", emite: 1, deco: { frente: datos(i + 80) }, sombra: false });
  }
  k.caja(l, { pos: [0, 40, -232], tam: [260, 80, 2], color: "#0c1524" });
  return l;
}

// ── retratos para las pantallas: una cara de muñeco grande, dibujada aparte ───────────────────────────
const lienzos = new Map();
export function retrato(nombre, t, pon, { cielo = "#0b2338", cam = null } = {}) {
  let c = lienzos.get(nombre);
  if (!c) { c = createCanvas(1080, 1920); lienzos.set(nombre, c); }
  const g = c.getContext("2d");
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
  g.fillStyle = cielo; g.fillRect(0, 0, 1080, 1920);
  const l = []; pon(l);
  k.pinta3d(g, cam || k.mira([0, 4.9, 6.2], [0, 4.6, 0]), l, { cielo: false, suelo: false, sombras: false });
  return c;
}
// La deco de una pantalla que enseña un lienzo (recortado al centro) con líneas de televisor.
export const enPantalla = (src, { y0 = 560, alto = 800, tinte = "rgba(40,160,255,0.08)" } = {}) => {
  const fn = (g) => {
    g.drawImage(src, 0, y0, 1080, alto * 1.0, 0, 0, 100, 100 * (alto / 1080) * (1080 / alto));
    g.fillStyle = tinte; g.fillRect(0, 0, 100, 100);
    g.fillStyle = "rgba(0,0,0,0.12)"; for (let y = 0; y < 100; y += 2) g.fillRect(0, y, 100, 0.7);
  };
  fn.propia = true;
  return fn;
};

// Números de cubos (3 × 5): "18", "001".
const DIG = { 0: ["111", "101", "101", "101", "111"], 1: ["010", "110", "010", "010", "111"], 8: ["111", "101", "111", "101", "111"] };
export function numero3d(l, texto, { pos = [0, 0, 0], cubo = 1, color = "#ff3b3b", emite = 0.6, rumbo = 0 } = {}) {
  const M = k.rotY(rumbo), ancho = texto.length * 4 - 1;
  [...texto].forEach((d, n) => (DIG[d] || DIG[0]).forEach((fila, j) => [...fila].forEach((c, i) => {
    if (c !== "1") return;
    const local = [(n * 4 + i - (ancho - 1) / 2) * cubo, (4 - j) * cubo + cubo / 2, 0];
    k.caja(l, { pos: [pos[0] + k.aplica(M, local)[0], pos[1] + local[1], pos[2] + k.aplica(M, local)[2]], M, tam: [cubo * 0.96, cubo * 0.96, cubo * 0.96], color, emite });
  })));
}

// La caja en las manos de un muñeco que la sostiene (pose k.poseSostiene(1)).
export function cajaEnManos(l, { pos, rumbo = 0, esc = 1, material = "oro", lado = 1.5, abierta = 0, salto = 0 }) {
  const o = k.aplica(k.rotY(rumbo), [0, 0, 1.55 * esc]);
  k.cajaDestino(l, { pos: [pos[0] + o[0], pos[1] + (2.55 + salto) * esc, pos[2] + o[2]], lado: lado * esc, material, abierta, rumbo });
}

// La llave dorada: anillo, caña y dientes. M gira toda la llave; tam: su largo.
export function llave(l, { pos, M = k.M_ID, tam = 1 }) {
  const s = tam / 3, oro = "#ffcf3a", pon = (c, d) => k.caja(l, { pos, M, centro: c.map((x) => x * s), tam: d.map((x) => x * s), color: oro, emite: 0.35 });
  pon([0, 1.2, 0], [1.4, 0.3, 0.3]); pon([0, 0.2, 0], [1.4, 0.3, 0.3]); pon([-0.55, 0.7, 0], [0.3, 1.0, 0.3]); pon([0.55, 0.7, 0], [0.3, 1.0, 0.3]);
  pon([0, -1.0, 0], [0.3, 2.2, 0.3]); pon([0.35, -1.7, 0], [0.4, 0.25, 0.3]); pon([0.3, -2.0, 0], [0.3, 0.25, 0.3]);
}

// La nota: un papel con letra a mano que se escribe con u (0-1).
export function nota(l, { pos, M = k.M_ID, tam = 1, u = 1, texto = ["Tu destino", "no está", "escrito"] }) {
  const deco = (g) => {
    g.fillStyle = "#fbf3dc"; g.fillRect(0, 0, 100, 100);
    g.strokeStyle = "rgba(120,150,200,0.35)"; g.lineWidth = 0.6; for (let y = 22; y < 100; y += 14) { g.beginPath(); g.moveTo(6, y); g.lineTo(94, y); g.stroke(); }
    g.fillStyle = "#2a1f5a"; g.font = "italic 700 15px Figtree"; g.textAlign = "center"; g.textBaseline = "alphabetic";
    const total = texto.join("").length; let n = Math.round(total * u);
    texto.forEach((linea, i) => { const s = linea.slice(0, Math.max(0, n)); n -= linea.length; g.fillText(s, 50, 34 + i * 22); });
  };
  k.caja(l, { pos, M, tam: [tam, tam * 0.75, 0.04], color: "#fbf3dc", emite: 0.25, deco: { frente: deco } });
}

// Mezcla dos cielos (para que la ciudad pase de noche a alarma).
export function mezCielo(A, B, u) {
  const c = (a, b) => k.mezColor(a, b, u), n = (a, b) => a + (b - a) * u;
  const hex = (s) => { const m = s.match(/\d+/g).map(Number); return "#" + m.slice(0, 3).map((x) => x.toString(16).padStart(2, "0")).join(""); };
  return { ...B, arriba: hex(c(A.arriba, B.arriba)), horizonte: hex(c(A.horizonte, B.horizonte)), niebla: hex(c(A.niebla, B.niebla)), luz: A.luz.map((x, i) => n(x, B.luz[i])), ambiente: n(A.ambiente, B.ambiente), sombra: n(A.sombra, B.sombra), sol: A.sol.map((x, i) => n(x, B.sol[i])), estrellas: A.estrellas, nubes: false };
}

// ── parte 2 ──────────────────────────────────────────────────────────────────────────────────────────
// El botón rojo gigante sobre su pedestal. presion: 0-1 (hundido).
const rayas = (g) => { g.fillStyle = "#1b1b1f"; g.fillRect(0, 0, 100, 100); g.fillStyle = "#f2c230"; for (let x = -100; x < 200; x += 28) { g.beginPath(); g.moveTo(x, 100); g.lineTo(x + 14, 100); g.lineTo(x + 64, 0); g.lineTo(x + 50, 0); g.closePath(); g.fill(); } };
export function boton(l, { pos = [0, 0, 0], presion = 0, brillo = 1 } = {}) {
  const [x, y, z] = pos;
  k.caja(l, { pos: [x, y + 1.2, z], tam: [5, 2.4, 5], color: "#2a2f3a", deco: { frente: rayas, der: rayas, izq: rayas, atras: rayas } });
  k.caja(l, { pos: [x, y + 2.55, z], tam: [5.4, 0.3, 5.4], color: "#9aa3ad" });
  const h = -0.55 * presion;
  k.caja(l, { pos: [x, y + 3.0 + h, z], tam: [3.6, 0.7, 3.6], color: "#e01a1a", emite: 0.35 * brillo });
  k.caja(l, { pos: [x, y + 3.5 + h, z], tam: [2.8, 0.5, 2.8], color: "#ff3030", emite: 0.45 * brillo });
  k.caja(l, { pos: [x, y + 3.85 + h, z], tam: [1.8, 0.3, 1.8], color: "#ff6a5a", emite: 0.6 * brillo });
}

// La criatura gigante: un cuerpo de bloques oscuro con cuernos, ojos rojos que brillan, dientes y brazos que se mecen.
// pos: el centro de la cabeza; esc: su tamaño (la cabeza mide 10·esc); boca: 0-1.
export function criatura(l, { pos, esc = 1, t = 0, boca = 0, rumbo = 0 }) {
  const M = k.rotY(rumbo), e = esc;
  const pon = (c, tam, color, extra = {}) => k.caja(l, { pos, M, centro: c.map((v) => v * e), tam: tam.map((v) => v * e), color, sombra: false, ...extra });
  pon([0, 0, 0], [10, 8, 9], "#2a1838");
  pon([0, -4.6 - 1.6 * boca, 0.6], [9, 2, 8], "#24142f");                            // mandíbula
  for (let i = -3; i <= 3; i++) pon([i * 1.2, -3.6, 4.4], [0.7, 1.2, 0.4], "#efe6d0");   // dientes
  for (const s of [-1, 1]) {
    pon([s * 2.4, 1.0, 4.55], [2.2, 1.3, 0.3], "#ff2a1a", { emite: 1 });                // ojos
    pon([s * 4.2, 5.2, -1], [1.4, 3.4, 1.4], "#1a0f24", { M: k.mulM(M, k.rotZ(-s * 0.4)) });
    pon([s * 4.9, 7.4, -1], [0.9, 2.4, 0.9], "#120a1a", { M: k.mulM(M, k.rotZ(-s * 0.7)) });
  }
  pon([0, -12, -2], [16, 14, 11], "#21122c");                                           // tronco
  for (const s of [-1, 1]) for (let j = 0; j < 5; j++) {
    const a = s * (0.6 + 0.12 * j + 0.15 * Math.sin(t * 1.3 + j * 0.6 + s));
    pon([s * (9 + j * 2.6 * Math.cos(a - s * 0.6)), -8 - j * 2.2, 1 + j * 0.8], [3.2, 3.2, 3.2], j % 2 ? "#2a1838" : "#341e45");
  }
}
// Nubes de bloques (blancas, un poco brillantes) para que la criatura salga de entre ellas.
export function nubesBloque(l, { centro, n = 18, ancho = 220, semilla = 5, color = "#e8ecf4", alto = 0 }) {
  const r = k.azar(semilla);
  for (let i = 0; i < n; i++) k.caja(l, { pos: [centro[0] + (r() - 0.5) * ancho, centro[1] + (r() - 0.5) * 30 + alto, centro[2] + (r() - 0.5) * 60], tam: [30 + r() * 40, 10 + r() * 10, 20 + r() * 25], color, emite: 0.25, sombra: false, borde: false });
}

// La pantalla con sombras de criaturas detrás de la muralla (u: cuánto se acercan).
export const sombrasTrasMuralla = (t, u = 0) => {
  const fn = (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 100); gr.addColorStop(0, "#2a0d18"); gr.addColorStop(1, "#08040a");
    g.fillStyle = gr; g.fillRect(0, 0, 100, 100);
    for (let i = 0; i < 5; i++) {
      const x = 10 + i * 20 + 4 * Math.sin(t * 0.8 + i), h = 40 + 14 * ((i * 37) % 3) + 12 * u, w = 14 + (i % 2) * 6;
      g.fillStyle = "#000000"; g.beginPath(); g.moveTo(x - w / 2, 70); g.lineTo(x - w / 2 + 2, 70 - h); g.lineTo(x, 70 - h - 8); g.lineTo(x + w / 2 - 2, 70 - h); g.lineTo(x + w / 2, 70); g.fill();
      g.fillStyle = "#ff2a1a"; g.fillRect(x - 4, 70 - h + 4, 2.5, 2); g.fillRect(x + 1.5, 70 - h + 4, 2.5, 2);
    }
    g.fillStyle = "#3a3f4a"; g.fillRect(0, 70, 100, 30);                      // la muralla
    g.strokeStyle = "rgba(0,0,0,0.4)"; g.lineWidth = 1; for (let y = 74; y < 100; y += 6) { g.beginPath(); g.moveTo(0, y); g.lineTo(100, y); g.stroke(); }
    g.fillStyle = "rgba(0,0,0,0.15)"; for (let y = 0; y < 100; y += 2) g.fillRect(0, y, 100, 0.7);
  };
  fn.propia = true;
  return fn;
};

// Un anillo de muralla alrededor de la ciudad, en bloques que pueden caer. cae(i) → 0-1 por bloque.
export const MURALLA_R = 330;
export const bloquesMuralla = (() => {
  const b = [], r = k.azar(21);
  for (let a = 0; a < 64; a++) for (let j = 0; j < 8; j++) {
    const ang = (a / 64) * Math.PI * 2;
    b.push({ ang, j, x: Math.sin(ang) * MURALLA_R, z: Math.cos(ang) * MURALLA_R - 60, y: 7 + j * 14, ret: r() * 0.9 + (7 - j) * 0.08, giro: (r() - 0.5) * 3, dx: (r() - 0.5) * 20 });
  }
  return b;
})();
export function muralla360(l, t, t0 = Infinity) {
  for (const b of bloquesMuralla) {
    const u = Math.max(0, t - t0 - b.ret);
    const y = Math.max(7, b.y - 30 * u * u), giro = Math.min(1, u) * b.giro;
    const M = k.mulM(k.rotY(b.ang), k.rotX(giro));
    k.caja(l, { pos: [b.x + b.dx * Math.min(1, u), y, b.z], M, tam: [33, 14, 14], color: b.j % 2 ? "#6b7080" : "#626777", sombra: false });
  }
}

// ── la cabina de control (parte 2): una sala cerrada y llena alrededor del botón (en el origen) ────────
// Pared +z con la puerta de metal (hueco de 12 en x -6..6), pared -z con la pantalla grande y monitores,
// paredes laterales con monitores y tuberías, consolas en anillo, columnas con franjas de luz, cables y mesas
// con ciudades holográficas. t anima los monitores y los pilotos.
const consola = (sem, t) => { const fn = (g) => { const r = k.azar(sem); g.fillStyle = "#061424"; g.fillRect(0, 0, 100, 100); for (let i = 0; i < 6; i++) { g.fillStyle = r() < 0.25 ? "#ff4a3a" : "#43d6ff"; g.fillRect(8, 10 + i * 14, 20 + 60 * Math.abs(Math.sin(t * (0.6 + r()) + i)), 6); } g.strokeStyle = "#2fb0ff"; g.lineWidth = 2; g.strokeRect(3, 3, 94, 94); }; fn.propia = true; return fn; };
const grafica = (sem, t) => { const fn = (g) => { const r = k.azar(sem); g.fillStyle = "#04101c"; g.fillRect(0, 0, 100, 100); g.strokeStyle = "#1d4a6a"; g.lineWidth = 1; for (let x = 10; x < 100; x += 15) { g.beginPath(); g.moveTo(x, 5); g.lineTo(x, 95); g.stroke(); } g.strokeStyle = r() < 0.3 ? "#ff5a4a" : "#5ff2a0"; g.lineWidth = 3; g.beginPath(); for (let x = 0; x <= 100; x += 4) { const y = 55 + 25 * Math.sin(x * 0.09 + t * 2 + sem) * Math.cos(x * 0.03 + sem); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.strokeStyle = "#2fb0ff"; g.lineWidth = 2; g.strokeRect(3, 3, 94, 94); }; fn.propia = true; return fn; };
const mapa = (t) => { const fn = (g) => { g.fillStyle = "#03111d"; g.fillRect(0, 0, 100, 100); g.strokeStyle = "#2fb0ff"; g.lineWidth = 1.2; g.beginPath(); g.arc(50, 50, 38, 0, 7); g.stroke(); g.beginPath(); g.arc(50, 50, 24, 0, 7); g.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; g.fillStyle = "#5fd3ff"; g.fillRect(50 + 30 * Math.cos(a) - 2, 50 + 30 * Math.sin(a) - 2, 4, 4); } const a = t * 1.5; g.strokeStyle = "rgba(255,80,60,0.9)"; g.lineWidth = 2.5; g.beginPath(); g.moveTo(50, 50); g.lineTo(50 + 38 * Math.cos(a), 50 + 38 * Math.sin(a)); g.stroke(); }; fn.propia = true; return fn; };
const CAB = { x: 24, zA: -18, zB: 15, alto: 20 };
const cabinaFija = (() => {
  const l = [], { x: X, zA, zB, alto: H } = CAB, pared = "#141c2a", r = k.azar(77);
  // paredes y techo
  k.caja(l, { pos: [0, H / 2, zA - 0.5], tam: [2 * X, H, 1], color: pared });
  k.caja(l, { pos: [-(X + 6) / 2 - 1.5, H / 2, zB + 0.5], tam: [X - 6 + 3, H, 1], color: pared });
  k.caja(l, { pos: [(X + 6) / 2 + 1.5, H / 2, zB + 0.5], tam: [X - 6 + 3, H, 1], color: pared });
  k.caja(l, { pos: [0, 12 + (H - 12) / 2, zB + 0.5], tam: [12, H - 12, 1], color: pared });
  for (const s of [-1, 1]) k.caja(l, { pos: [s * (X + 0.5), H / 2, (zA + zB) / 2], tam: [1, H, zB - zA + 2], color: pared });
  k.caja(l, { pos: [0, H + 0.5, (zA + zB) / 2], tam: [2 * X + 2, 1, zB - zA + 2], color: "#0d131d", sombra: false });
  // franjas de luz en el techo
  for (const x of [-12, 0, 12]) k.caja(l, { pos: [x, H - 0.1, (zA + zB) / 2], tam: [1.2, 0.2, zB - zA - 4], color: "#bfe8ff", emite: 1, borde: false, sombra: false });
  // columnas con franja azul
  for (const x of [-X + 1.5, X - 1.5]) for (const z of [zA + 1.5, 0, zB - 1.5]) {
    k.caja(l, { pos: [x, H / 2, z], tam: [3, H, 3], color: "#232d3d" });
    k.caja(l, { pos: [x, H / 2, z], tam: [3.2, H, 0.5], color: "#2fa8ff", emite: 0.8, borde: false, sombra: false });
  }
  // tuberías por las paredes laterales
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) k.caja(l, { pos: [s * (X - 0.6), 15 + i * 1.4, (zA + zB) / 2], tam: [0.8, 0.8, zB - zA], color: i === 1 ? "#7a3b2a" : "#4a5466" });
  // mesas con ciudades holográficas a los lados
  for (const [x, z, sem] of [[-15, 6, 91], [15, 6, 92], [-15, -9, 93], [15, -9, 94]]) {
    k.caja(l, { pos: [x, 1.6, z], tam: [8, 3.2, 8], color: "#1b2433" });
    k.caja(l, { pos: [x, 3.25, z], tam: [7.6, 0.1, 7.6], color: "#0d6fa8", emite: 0.8, borde: false, sombra: false });
    l.push(...ciudad({ semilla: sem, radio: 2, esc: 0.045, centro: [x, 3.3, z], hospital: false, rascacielos: false, simple: true, noche: 1 }).cajas);
  }
  // cables del botón a las consolas
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + 0.2; k.caja(l, { pos: [Math.cos(a) * 5.5, 0.12, Math.sin(a) * 5.5], M: k.rotY(-a), tam: [7, 0.24, 0.35], color: i % 2 ? "#151515" : "#3a1a1a", sombra: false }); }
  // cajas y bidones por las esquinas
  for (let i = 0; i < 10; i++) { const x = (r() < 0.5 ? -1 : 1) * (17 + r() * 4), z = zA + 2 + r() * 4; k.caja(l, { pos: [x, 0.9, z], rumbo: r(), tam: [1.8, 1.8, 1.8], color: r() < 0.5 ? "#4a4f5c" : "#5a4630" }); }
  return l;
})();
export function cabina(t = 0, { puerta = 0 } = {}) {
  const l = cabinaFija.slice(), { x: X, zA, zB } = CAB;
  // monitores: muro del fondo (-z), pared de la puerta (+z) y laterales
  let n = 0;
  for (let i = -3; i <= 3; i++) for (let j = 0; j < 3; j++) {
    if (Math.abs(i) <= 1 && j >= 1) continue;           // hueco para la pantalla grande
    const deco = (n++ % 3) ? consola(i * 7 + j, t) : grafica(i * 5 + j, t);
    k.caja(l, { pos: [i * 6.4, 4 + j * 4.6, zA + 0.1], tam: [5.8, 4, 0.3], color: "#05101c", emite: 1, sombra: false, deco: { frente: deco } });
  }
  k.caja(l, { pos: [0, 11.5, zA + 0.15], tam: [18, 8.5, 0.3], color: "#05101c", emite: 1, sombra: false, deco: { frente: mapa(t) } });
  for (const s of [-1, 1]) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    k.caja(l, { pos: [s * (10 + i * 6.2), 6 + j * 4.6, zB - 0.1], M: k.rotY(Math.PI), tam: [5.6, 4, 0.3], color: "#05101c", emite: 1, sombra: false, deco: { frente: consola(40 + s * 9 + i * 3 + j, t) } });
    k.caja(l, { pos: [s * (X - 0.1), 6 + j * 4.6, -2 + i * 7], M: k.rotY(-s * Math.PI / 2), tam: [6, 4, 0.3], color: "#05101c", emite: 1, sombra: false, deco: { frente: (i + j) % 2 ? grafica(60 + s * 4 + i + j, t) : consola(70 + s * 5 + i + j, t) } });
  }
  // consolas en anillo, mirando al botón, con pilotos que parpadean
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * 6.283 + 0.52, x = Math.cos(a) * 11, z = Math.sin(a) * 11 - 1, M = k.rotY(Math.PI / 2 - a + Math.PI);
    k.caja(l, { pos: [x, 1.2, z], M, tam: [6, 2.4, 2], color: "#283246" });
    k.caja(l, { pos: [x, 2.7, z], M: k.mulM(M, k.rotX(-0.6)), tam: [5.6, 0.2, 1.8], color: "#06121f", emite: 1, sombra: false, deco: { arriba: consola(100 + i, t) } });
    for (let p = 0; p < 4; p++) { const on = Math.sin(t * (3 + p) + i * 2 + p) > 0; const d = k.aplica(M, [-2 + p * 1.3, 0, 1.05]); k.caja(l, { pos: [x + d[0], 1.8, z + d[2]], tam: [0.35, 0.35, 0.1], color: on ? (p % 2 ? "#ff3b2a" : "#3bff8a") : "#202020", emite: on ? 1 : 0, borde: false, sombra: false }); }
  }
  // la puerta (dos hojas) y la luz del pasillo
  for (const s of [-1, 1]) k.caja(l, { pos: [s * (3 + 6 * puerta), 6, zB + 0.2], tam: [6, 12, 0.6], color: "#5a6270" });
  k.caja(l, { pos: [0, 6, zB + 0.9], tam: [12, 12, 0.2], color: "#ffd9a0", emite: 1, borde: false, sombra: false });
  return l;
}
export const LUCES_CABINA = [{ pos: [0, 16, -2], color: [120, 190, 255], radio: 30, fuerza: 0.5 }];
export const SUELO_CABINA = { y: 0, color: "#1a2230", rejilla: 3, colorRejilla: "rgba(80,150,220,0.25)", radioRejilla: 60 };

// ── parte 3 ──────────────────────────────────────────────────────────────────────────────────────────
// Una criatura que camina: la de la parte 2 con piernas. pie: dónde pisa; esc: 1 → mide unos 38 de alto.
// anda: la fase del paso (avanza con t); 0 = quieta. boca 0-1 (habla).
export function monstruo(l, { pie, esc = 1, t = 0, anda = null, rumbo = 0, boca = 0, inclina = 0 }) {
  const e = esc, Mr = k.rotY(rumbo), f = anda == null ? 0 : anda;
  const bob = anda == null ? 0 : Math.abs(Math.sin(f)) * 1.2 * e;
  const cab = [pie[0], pie[1] + 29 * e + bob, pie[2]];
  criatura(l, { pos: k.aplica ? [cab[0] + k.aplica(Mr, [0, 0, 3 * e * inclina])[0], cab[1] - 2 * e * inclina, cab[2] + k.aplica(Mr, [0, 0, 3 * e * inclina])[2]] : cab, esc: e, t, boca, rumbo });
  for (const s of [-1, 1]) {
    const sw = anda == null ? 0 : s * 0.5 * Math.sin(f);
    const d = k.aplica(Mr, [s * 4.5 * e, 0, -2 * e]);
    k.caja(l, { pos: [pie[0] + d[0], pie[1] + 19 * e + bob, pie[2] + d[2]], M: k.mulM(Mr, k.rotX(sw)), centro: [0, -5 * e, 0], tam: [5 * e, 10 * e, 5 * e], color: "#1d1026", sombra: false });
  }
}
// Ojos rojos de un monstruo (para el brillo después de pintar).
export function ojosMonstruo(pie, esc = 1, rumbo = 0, anda = null) {
  const e = esc, bob = anda == null ? 0 : Math.abs(Math.sin(anda)) * 1.2 * e, Mr = k.rotY(rumbo);
  return [-1, 1].map((s) => { const d = k.aplica(Mr, [s * 2.4 * e, 1.0 * e, 4.6 * e]); return [pie[0] + d[0], pie[1] + 29 * e + bob + d[1], pie[2] + d[2]]; });
}

// Un montón de escombros: bloques de muro y de edificio caídos, girados.
export function escombros(l, { centro = [0, 0, 0], n = 14, radio = 4, semilla = 3, tam = 1.6, colores = ["#6b7080", "#8a8f9c", "#9a7a5a", "#5a5f6c"] }) {
  const r = k.azar(semilla);
  for (let i = 0; i < n; i++) {
    const a = r() * 6.283, d = r() * radio, s = tam * (0.6 + r() * 0.9);
    k.caja(l, { pos: [centro[0] + Math.cos(a) * d, centro[1] + s * 0.4 + (radio - d) * 0.25 * r(), centro[2] + Math.sin(a) * d], M: k.mulM(k.rotY(r() * 3), k.rotX((r() - 0.5) * 0.9)), tam: [s * (1 + r()), s, s * (0.8 + r() * 0.6)], color: colores[i % colores.length] });
  }
}

// La barrera azul sobre la muralla: haces de luz que suben (u 0-1) desde cada bloque superior.
export function barrera(l, u = 1, { alto = 160 } = {}) {
  if (u <= 0) return;
  for (let a = 0; a < 64; a += 2) {
    const ang = (a / 64) * Math.PI * 2, x = Math.sin(ang) * MURALLA_R, z = Math.cos(ang) * MURALLA_R - 60;
    k.caja(l, { pos: [x, 114 + alto * u / 2, z], M: k.rotY(ang), tam: [3, alto * u, 3], color: "#7fd8ff", emite: 1, borde: false, sombra: false });
  }
}
// La muralla que vuelve a subir (u 0-1): los bloques salen del suelo, de abajo arriba.
export function murallaSube(l, u) {
  for (const b of bloquesMuralla) {
    const v = k.suave(k.tramo(u * 1.6 - b.j * 0.08, 0, 0.5));
    if (v <= 0) continue;
    k.caja(l, { pos: [b.x, 7 + (b.y - 7) * v, b.z], M: k.rotY(b.ang), tam: [33, 14 * Math.max(0.05, v), 14], color: b.j % 2 ? "#6b7080" : "#626777", sombra: false });
  }
}

// Fuegos y humo: brillos naranjas en puntos de la ciudad (dibujar después de pinta3d).
export function fuegos(g, cam, t, puntos, { al = 1 } = {}) {
  puntos.forEach(([x, y, z], i) => { const p = 0.75 + 0.25 * Math.sin(t * 9 + i * 2.3) * Math.sin(t * 5.3 + i); brilloEn(g, cam, [x, y, z], 14, "255,120,40", al * p); });
}
export const FUEGOS = (() => { const r = k.azar(61), p = []; for (let i = 0; i < 14; i++) p.push([(r() < 0.5 ? -1 : 1) * (26 + r() * 60), 4 + r() * 30, -20 - r() * 220]); return p; })();

// El cielo de la ciudad atacada: noche roja.
export const CIELO_ROJO = { ...k.CIELOS.noche, arriba: "#0d0610", horizonte: "#5a1a1c", niebla: "#3a1418", estrellas: false };

// Una pantalla con el mensaje que se escribe solo (u: cuánto se ha escrito).
export const mensaje = (lineas, u, t) => {
  const fn = (g) => {
    g.fillStyle = "#12040a"; g.fillRect(0, 0, 100, 100);
    g.strokeStyle = "#ff3b30"; g.lineWidth = 1.6; g.strokeRect(3, 3, 94, 94);
    g.fillStyle = "#ff3b30"; g.font = "bold 7px Figtree, sans-serif"; g.textAlign = "center";
    g.fillText("! ADVERTENCIA !", 50, 15);
    const total = lineas.join("").length; let quedan = Math.floor(total * u);
    g.font = "bold 8.5px Figtree, sans-serif"; g.fillStyle = "#ffe8e0";
    lineas.forEach((ln, i) => { const s = ln.slice(0, Math.max(0, quedan)); quedan -= ln.length; g.fillText(s, 50, 34 + i * 14); });
    if (Math.sin(t * 8) > 0 && u < 1) { g.fillRect(70, 30 + 14 * Math.min(lineas.length - 1, Math.floor(u * lineas.length)), 3, 6); }
    g.fillStyle = "rgba(0,0,0,0.15)"; for (let y = 0; y < 100; y += 2) g.fillRect(0, y, 100, 0.7);
  };
  fn.propia = true;
  return fn;
};
// La ciudad atacada, una sola vez: edificios + escombros por la avenida.
export const CIUDAD_NOCHE = ciudad({ semilla: 3, radio: 5, noche: 1 });
export const CALLE_ROTA = (() => { const l = []; for (let i = 0; i < 8; i++) escombros(l, { centro: [(i % 2 ? 1 : -1) * (6 + (i * 7) % 9), 0, 20 - i * 26], n: 7, radio: 3, semilla: 80 + i }); return l; })();
