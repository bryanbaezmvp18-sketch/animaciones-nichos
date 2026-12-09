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
