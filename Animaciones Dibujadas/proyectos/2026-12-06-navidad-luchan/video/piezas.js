// Las piezas de «Señor, dame años para cuidar a mis padres». Él (chaqueta roja), sus padres ya mayores (papá con
// bastón, mamá abuela) y ellos mismos de jóvenes, cuando él era bebé y niño. Fondos ilustrados (k.fondoFoto).
import * as k from "#kit";
import * as al from "./alegria.js";
import * as pa from "./padres.js";
import * as ca from "./cansado.js";
import * as di from "./diciembre.js";
import * as tr_ from "./traicion.js";
import * as mi from "./miedo.js";
const { suave: su, tramo: tr, mez: mz } = k;
export const { EL, el, elCara, oscuro, corazonLuz, corazonesSuben, fondo, quien, NINO, nino, sepia, gris, mariposas } = al;
export const { PAPA, MAMI, polaroid, fotoPadres, celularGrande } = pa;
export const { calendario, bateria, motivo } = di;
export const regalo = tr_.regalo, reloj = mi.reloj, figuraLuz = ca.figuraLuz;
// sus padres de jóvenes
export const PAPAJ = { tipo: "hombre", pelo: "corto", ropa: { chaqueta: "#5a6a8a", chaqueta2: "#3a4660", claro: "#7a8aaa", pelo: "#2a1a12" } };
export const MAMAJ = { tipo: "mujer", pelo: "largo", ropa: { chaqueta: "#d9845a", chaqueta2: "#a85a3a", claro: "#f2a67a", pelo: "#3a2214" } };
export const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
export const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
// un recuerdo: tono cálido de foto vieja y bordes que se desvanecen
export function recuerdo(g, al = 1) {
  sepia(g, 0.45 * al);
  const vg = g.createRadialGradient(540, 1100, 400, 540, 1100, 1100); vg.addColorStop(0, "rgba(255,230,190,0)"); vg.addColorStop(1, `rgba(255,230,190,${0.35 * al})`);
  g.fillStyle = vg; g.fillRect(0, 0, 1080, 1920);
}
// una laptop sobre un escritorio, con la pantalla encendida
export function laptop(g, t, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "#2a2e36"; k.redondo(g, -170, -230, 340, 220, 14); g.fill();
  const sg = g.createLinearGradient(0, -215, 0, -25); sg.addColorStop(0, "#8ec5f0"); sg.addColorStop(1, "#4a7ab0"); g.fillStyle = sg; g.fillRect(-155, -215, 310, 190);
  g.fillStyle = "rgba(255,255,255,0.7)"; for (let i = 0; i < 6; i++) g.fillRect(-135, -195 + i * 28, 120 + ((i * 53 + Math.floor(t * 4)) % 140), 10);
  g.fillStyle = "#3a3f4a"; g.beginPath(); g.moveTo(-200, 0); g.lineTo(200, 0); g.lineTo(170, -14); g.lineTo(-170, -14); g.closePath(); g.fill();
  g.restore();
  k.brillo(g, x, y - 120 * s, 360 * s, "150,200,255", 0.35);
}
// un escritorio de madera
export function escritorio(g, y) {
  const dg = g.createLinearGradient(0, y, 0, y + 400); dg.addColorStop(0, "#6a4428"); dg.addColorStop(1, "#3a2414");
  g.fillStyle = dg; g.fillRect(-100, y, 1280, 420); g.fillStyle = "#8a5a36"; g.fillRect(-100, y, 1280, 16);
}
// una mesa de comedor
export function mesa(g, y, al = 1) {
  g.save(); g.globalAlpha *= al;
  g.fillStyle = "#e8dcc8"; g.beginPath(); g.ellipse(540, y, 520, 70, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#d4c4a8"; g.fillRect(20, y, 1040, 60); g.fillStyle = "#6a4428"; g.fillRect(120, y + 60, 40, 300); g.fillRect(920, y + 60, 40, 300);
  g.restore();
}
// un plato con comida y una vela encendida sobre la mesa
export function platos(g, t, y) {
  for (const x of [300, 540, 780]) { g.fillStyle = "#fff"; g.beginPath(); g.ellipse(x, y, 90, 24, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = "#e0904a"; g.beginPath(); g.ellipse(x, y - 6, 50, 12, 0, 0, Math.PI * 2); g.fill(); }
}
// un ramo de flores
export function flores(g, t, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.strokeStyle = "#3a8a4a"; g.lineWidth = 6; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(0, 60); g.lineTo(i * 22, -60 + Math.abs(i) * 10); g.stroke(); }
  const col = ["#ef6a8a", "#f2d060", "#ef6a55", "#c88af0", "#f29a5a"];
  for (let i = -2; i <= 2; i++) { const fx = i * 22, fy = -70 + Math.abs(i) * 10 + Math.sin(t * 3 + i) * 3; g.fillStyle = col[i + 2]; for (let p = 0; p < 5; p++) { const a = p / 5 * Math.PI * 2; g.beginPath(); g.arc(fx + Math.cos(a) * 14, fy + Math.sin(a) * 14, 11, 0, 7); g.fill(); } g.fillStyle = "#fff2b0"; g.beginPath(); g.arc(fx, fy, 8, 0, 7); g.fill(); }
  g.fillStyle = "#f6f0e2"; g.beginPath(); g.moveTo(-50, 0); g.lineTo(50, 0); g.lineTo(20, 90); g.lineTo(-20, 90); g.closePath(); g.fill();
  g.restore();
}
export { virgen, resplandor, MANTO, ORO } from "./guadalupe.js";
import * as al2 from "./alegria.js";
export const { ESPOSA, HIJA, lluvia, nubesPreocupacion, cajaTriste } = al2;
export const MADRE = { tipo: "mujer", pelo: "largo", ropa: { chaqueta: "#8a5a9c", chaqueta2: "#5e3c6a", claro: "#b384c5", pelo: "#2a1a12" } };

// una rosa roja (de Castilla), en (x, y), abierta u (0..1)
export function rosa(g, x, y, s, u = 1, rot = 0) {
  if (u <= 0.003) return;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s * u, s * u);
  g.fillStyle = "#3a8a4a"; g.beginPath(); g.ellipse(-22, 18, 16, 8, -0.6, 0, 7); g.ellipse(22, 18, 16, 8, 0.6, 0, 7); g.fill();
  const cols = ["#8e1a2a", "#b8243a", "#d93a4e", "#ef5a6a"];
  for (let c = 0; c < 4; c++) { g.fillStyle = cols[c]; const rr = 26 - c * 6; for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + c * 0.6; g.beginPath(); g.ellipse(Math.cos(a) * rr * 0.4, Math.sin(a) * rr * 0.4, rr * 0.7, rr * 0.55, a, 0, 7); g.fill(); } }
  g.restore();
}
// rosas y pétalos que caen
export function lluviaRosas(g, t, al = 1, n = 22, semilla = 3) {
  if (al <= 0.003) return;
  const az = k.azar(semilla);
  g.save(); g.globalAlpha *= al;
  for (let i = 0; i < n; i++) {
    const x0 = az() * 1180 - 50, vel = 140 + az() * 160, fase = az() * 20, y = ((t * vel + fase * 100) % 2200) - 150, x = x0 + Math.sin(t * 1.3 + i) * 40;
    if (i % 3 === 0) rosa(g, x, y, 0.8 + az() * 0.4, 1, t + i);
    else { g.fillStyle = i % 2 ? "#d93a4e" : "#b8243a"; g.beginPath(); g.ellipse(x, y, 14, 8, t * 2 + i, 0, 7); g.fill(); }
  }
  g.restore();
}
// una paloma blanca que vuela; (x, y), ala: fase
export function paloma(g, t, x, y, s, al = 1) {
  if (al <= 0.003) return;
  const aleteo = Math.sin(t * 9);
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= al;
  k.brillo(g, 0, 0, 160, "255,250,230", 0.5);
  g.fillStyle = "#f6f4ee";
  g.beginPath(); g.ellipse(0, 0, 60, 24, -0.1, 0, 7); g.fill();
  g.beginPath(); g.arc(52, -14, 18, 0, 7); g.fill();
  g.fillStyle = "#f2a040"; g.beginPath(); g.moveTo(68, -14); g.lineTo(84, -10); g.lineTo(68, -6); g.fill();
  g.fillStyle = "#2a1a12"; g.beginPath(); g.arc(57, -18, 3, 0, 7); g.fill();
  g.fillStyle = "#e8e4dc"; g.beginPath(); g.moveTo(-55, 0); g.lineTo(-100, -16); g.lineTo(-96, 14); g.closePath(); g.fill();
  g.fillStyle = "#ffffff";
  for (const sd of [1, 0.7]) { g.beginPath(); g.moveTo(-10, -6); g.quadraticCurveTo(-30, -90 * aleteo * sd, -80, -110 * aleteo * sd); g.quadraticCurveTo(0, -60 * aleteo * sd, 30, -8); g.closePath(); g.fill(); }
  g.restore();
}
// monedas de oro y una joya que caen (las riquezas); gris: 0..1 las apaga
export function riquezas(g, t, t0, cx, y0, al = 1) {
  if (al <= 0.003) return;
  const az = k.azar(12);
  g.save(); g.globalAlpha *= al;
  for (let i = 0; i < 26; i++) {
    const d = az() * 0.6, c = k.entra(tr(t, t0 + d, t0 + d + 0.6)), x = cx + (az() - 0.5) * 700, y = mz(-100, y0 - az() * 120, c), w = Math.abs(Math.cos(t * 4 + i)) * 34 + 6;
    if (c <= 0) continue;
    g.fillStyle = "#b8862a"; g.beginPath(); g.ellipse(x, y + 4, w, 34, 0, 0, 7); g.fill();
    g.fillStyle = "#f2c45a"; g.beginPath(); g.ellipse(x, y, w, 34, 0, 0, 7); g.fill();
  }
  k.brillo(g, cx, y0 - 80, 500, "255,214,120", 0.35);
  g.restore();
}
// el manto de la Virgen que se extiende como un techo de estrellas sobre la gente; u: 0..1 cuánto se ha abierto
export function mantoArco(g, t, cx, cy, r, u) {
  if (u <= 0.003) return;
  const rr = r * k.entra(u);
  g.save();
  const mg = g.createRadialGradient(cx, cy, rr * 0.2, cx, cy, rr); mg.addColorStop(0, "rgba(31,122,114,0.15)"); mg.addColorStop(0.75, "rgba(31,122,114,0.75)"); mg.addColorStop(1, "rgba(20,86,80,0.95)");
  g.fillStyle = mg; g.beginPath(); g.moveTo(cx - rr, cy);
  for (let i = 0; i <= 40; i++) { const a = Math.PI + (i / 40) * Math.PI; g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.75 + Math.sin(i * 0.9 + t * 2) * 8); }
  g.lineTo(cx + rr, cy); g.quadraticCurveTo(cx, cy - rr * 0.3, cx - rr, cy); g.closePath(); g.fill();
  g.strokeStyle = "#f2c45a"; g.lineWidth = 8; g.beginPath();
  for (let i = 0; i <= 40; i++) { const a = Math.PI + (i / 40) * Math.PI, x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr * 0.75 + Math.sin(i * 0.9 + t * 2) * 8; i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.stroke();
  g.fillStyle = "#f2c45a"; const az = k.azar(4);
  for (let i = 0; i < 20; i++) { const a = Math.PI + (0.1 + az() * 0.8) * Math.PI, d = 0.55 + az() * 0.35; const x = cx + Math.cos(a) * rr * d, y = cy + Math.sin(a) * rr * 0.75 * d; g.save(); g.translate(x, y); g.beginPath(); for (let j = 0; j < 10; j++) { const b = -Math.PI / 2 + j * Math.PI / 5, q = j % 2 ? 6 : 14; g.lineTo(Math.cos(b) * q, Math.sin(b) * q); } g.fill(); g.restore(); }
  k.brillo(g, cx, cy - rr * 0.4, rr, "120,220,200", 0.2 * u);
  g.restore();
}
export { palabraLuz } from "./mundo.js";
export const confeti = al2.confeti, suenos = di.suenos;
export const luces = di.luces;
export const ABUELA2 = { tipo: "abuela", ropa: { chaqueta: "#2F6F6A", chaqueta2: "#1f4a47", claro: "#4f9690" } };
export const HERMANO = { tipo: "hombre", ropa: { chaqueta: "#3a5a8c", chaqueta2: "#263d60", claro: "#5f84bb" } };

// ---------------------------------------------------------------- Navidad
// el árbol de Navidad: base en (x, y); enc: 0..1 cuánto se han encendido las luces
export function arbol(g, t, x, y, s, enc = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "#5a3a22"; g.fillRect(-26, -60, 52, 70);
  g.fillStyle = "#C9372C"; k.redondo(g, -70, -10, 140, 50, 10); g.fill();
  const capas = [[-60, 260, 220], [-240, 210, 220], [-410, 160, 200], [-560, 110, 180]];
  capas.forEach(([cy, w, h], i) => {
    const gr = g.createLinearGradient(-w, 0, w, 0); gr.addColorStop(0, "#14502e"); gr.addColorStop(0.5, "#2a8a4a"); gr.addColorStop(1, "#14502e");
    g.fillStyle = gr; g.beginPath(); g.moveTo(-w, cy); g.quadraticCurveTo(0, cy + 30, w, cy); g.lineTo(0, cy - h); g.closePath(); g.fill();
  });
  // guirnalda y bolas
  const cols = ["255,90,90", "255,214,90", "120,200,255", "255,150,220"];
  const az = k.azar(17);
  for (let i = 0; i < 34; i++) {
    const v = az(), fila = Math.floor(v * 4), c = capas[fila], hh = az();
    const yy = c[0] - hh * c[2] * 0.85, ww = c[1] * (1 - hh) * 0.85, xx = (az() * 2 - 1) * ww;
    const on = enc * (0.6 + 0.4 * Math.sin(t * 3 + i * 1.7));
    if (i % 3 === 0) { g.fillStyle = ["#C9372C", "#f2c45a", "#3a6ac0"][i % 3 === 0 ? (i / 3) % 3 : 0]; g.beginPath(); g.arc(xx, yy, 16, 0, 7); g.fill(); g.fillStyle = "rgba(255,255,255,0.5)"; g.beginPath(); g.arc(xx - 5, yy - 5, 5, 0, 7); g.fill(); }
    else if (on > 0.02) { k.brillo(g, xx, yy, 40, cols[i % 4], on); g.fillStyle = `rgba(${cols[i % 4]},${0.5 + 0.5 * on})`; g.beginPath(); g.arc(xx, yy, 7, 0, 7); g.fill(); }
  }
  // la estrella
  const es = 0.4 + 0.6 * enc;
  k.brillo(g, 0, -640, 200, "255,226,150", es);
  g.fillStyle = "#f2c45a"; g.beginPath(); for (let j = 0; j < 10; j++) { const a = -Math.PI / 2 + j * Math.PI / 5, q = j % 2 ? 20 : 48; g.lineTo(Math.cos(a) * q, -640 + Math.sin(a) * q); } g.closePath(); g.fill();
  g.restore();
}
// nieve que cae
export function nieve(g, t, al = 1, n = 80) {
  if (al <= 0.003) return;
  const az = k.azar(41);
  g.save(); g.fillStyle = `rgba(255,255,255,${0.75 * al})`;
  for (let i = 0; i < n; i++) { const r = 2 + az() * 5, vel = 40 + r * 18, x = (az() * 1200 + Math.sin(t * 0.8 + i) * 30) % 1180 - 50, y = ((t * vel + az() * 2000) % 2100) - 100; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  g.restore();
}
// una silla de madera vacía, vista de frente; (x, y) el suelo
export function silla(g, x, y, s, al = 1) {
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= al;
  g.fillStyle = "#6a4428"; g.fillRect(-90, -420, 22, 420); g.fillRect(68, -420, 22, 420); g.fillRect(-90, -420, 180, 26); g.fillRect(-90, -330, 180, 18);
  g.fillStyle = "#8a5a36"; g.fillRect(-100, -210, 200, 30); g.fillStyle = "#5a3a22"; g.fillRect(-90, -180, 20, 180); g.fillRect(70, -180, 20, 180);
  g.restore();
}
// una grieta de luz en el suelo entre dos personas; abre: 0..1
export function grieta(g, t, x0, x1, y, abre, luz = 0) {
  if (abre <= 0.003) return;
  g.save();
  const pts = []; for (let i = 0; i <= 12; i++) pts.push([mz(x0, x1, i / 12), y + Math.sin(i * 2.3) * 18]);
  g.lineCap = "round";
  g.strokeStyle = luz > 0 ? `rgba(255,214,150,${luz})` : "#120c0a"; g.lineWidth = 24 * abre; g.beginPath(); pts.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.stroke();
  if (luz > 0) k.brillo(g, (x0 + x1) / 2, y, (x1 - x0) * 0.6, "255,214,150", luz * 0.6);
  g.restore();
}
// la estrella de Belén con su estela
export function estrellaBelen(g, t, x, y, s, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.globalAlpha *= al;
  k.brillo(g, x, y, 380 * s, "255,236,190", 0.9);
  g.globalCompositeOperation = "lighter";
  g.fillStyle = "rgba(255,240,210,0.9)";
  for (const [a, l] of [[0, 1], [Math.PI / 2, 1.6], [Math.PI, 1], [-Math.PI / 2, 0.8]]) { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, -10 * s); g.lineTo(150 * l * s, 0); g.lineTo(0, 10 * s); g.closePath(); g.fill(); g.restore(); }
  g.restore();
}
export const AMIGO = { tipo: "joven", ropa: { chaqueta: "#3a8a5a", chaqueta2: "#24603c", claro: "#5fb07f" } };
// un paraguas abierto; (x, y) la punta de abajo del mango
export function paraguas(g, x, y, s, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= al;
  g.strokeStyle = "#2a1a12"; g.lineWidth = 8; g.lineCap = "round"; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -420); g.stroke();
  g.beginPath(); g.arc(-18, 0, 18, 0, Math.PI); g.stroke();
  const gr = g.createLinearGradient(-300, 0, 300, 0); gr.addColorStop(0, "#1f4a8a"); gr.addColorStop(0.5, "#3a6ac0"); gr.addColorStop(1, "#1f4a8a");
  g.fillStyle = gr; g.beginPath(); g.moveTo(-300, -380); g.quadraticCurveTo(0, -620, 300, -380);
  for (let i = 3; i >= -3; i--) g.quadraticCurveTo(i * 100 + 50, -410, i * 100 - 50 + (i === -3 ? -50 : 0), -380);
  g.closePath(); g.fill();
  g.restore();
}
export const taza = al2.taza;
import * as co_ from "./corazon.js";
import * as vo_ from "./volver.js";
import * as pr_ from "./proceso.js";
import * as ca_ from "./cansado.js";
export const mascara = co_.mascara, piedra = co_.piedra, lagrima = vo_.lagrima, florCrece = pr_.flor, luzJesus = ca_.figuraLuz, sombraMiedo = mi.sombraMiedo;
export const ELLA = ESPOSA;
// la altura de la cara de una figura de pie (o sentada) desde su suelo
export const caraY = (P, suelo, esc, postura) => suelo - k.altoCabeza(P.tipo || "mujer", postura) * esc;
export const facturas = ca_.facturas, JOVEN = al2.JOVEN;
import * as la_ from "./latinos.js";
export const maleta = la_.maleta;
