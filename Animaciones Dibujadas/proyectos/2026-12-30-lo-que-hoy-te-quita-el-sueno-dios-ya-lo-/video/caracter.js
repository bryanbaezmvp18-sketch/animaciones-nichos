// Las piezas de «Ayúdame a controlar mi carácter». Él (chaqueta roja), su esposa (verde) y su hija.
import * as k from "#kit";
import * as eb from "./estoybien.js";
import * as fa from "./familia.js";
import * as tr_ from "./traicion.js";
import * as vi from "./viernes.js";
const { suave: su, tramo: tr, mez: mz } = k;
export const { EL, el, elCara, figuraLuz, conCam, amanecer, lluvia, oscuro, corazonLuz, camaNoche, ruinas, corazonesSuben, HIJA, quien, capilla, espejo } = eb;
export const { abrazoLado } = fa;
export const { paloma } = tr_;
export const { balanza } = vi;
export const corazon = eb.corazon;
export const ESPOSA = { tipo: "mujer", pelo: "largo", ropa: { chaqueta: "#2F6F6A", chaqueta2: "#1f4a47", claro: "#4f9690", pelo: "#3a2214" } };

// ---------------------------------------------------------------- las palabras que hieren: esquirlas rojas que salen de la boca y vuelan a alguien
export function palabrasHirientes(g, t, x0, y0, x1, y1, u, n = 7) {
  const az = k.azar(81);
  for (let i = 0; i < n; i++) {
    const d = i / n * 0.6, v = tr(u, d, d + 0.4); if (v <= 0 || v >= 1) continue;
    const x = mz(x0, x1, su(v)) + (az() - 0.5) * 80, y = mz(y0, y1, su(v)) - Math.sin(Math.PI * v) * (60 + az() * 80);
    g.save(); g.translate(x, y); g.rotate(t * 6 + i); const s = 0.8 + az() * 0.6; g.scale(s, s);
    g.fillStyle = "#e0302a"; g.beginPath(); for (let j = 0; j < 10; j++) { const r = j % 2 ? 14 : 36, a = (j / 10) * Math.PI * 2; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill();
    g.restore();
    k.brillo(g, x, y, 70, "255,80,60", 0.5);
  }
}

// las ondas rojas de un grito
export function grito(g, t, x, y, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.globalAlpha = al; g.strokeStyle = "#e0302a"; g.lineCap = "round";
  for (let i = 0; i < 4; i++) { const r = 60 + ((t * 300 + i * 70) % 280); g.lineWidth = 12 * (1 - r / 340); g.beginPath(); g.arc(x, y, r, -0.6, 0.6); g.stroke(); g.beginPath(); g.arc(x, y, r, Math.PI - 0.6, Math.PI + 0.6); g.stroke(); }
  g.restore();
}

// las palabras de paz: burbujitas doradas suaves
export function palabrasPaz(g, t, x0, y0, x1, y1, u, n = 7) {
  const az = k.azar(82);
  for (let i = 0; i < n; i++) {
    const d = i / n * 0.6, v = tr(u, d, d + 0.45); if (v <= 0 || v >= 1) continue;
    const x = mz(x0, x1, su(v)) + Math.sin(t * 3 + i) * 30, y = mz(y0, y1, su(v)) - Math.sin(Math.PI * v) * 100;
    k.brillo(g, x, y, 80, "255,214,150", 0.8 * Math.sin(Math.PI * v));
    g.fillStyle = `rgba(255,236,200,${0.9 * Math.sin(Math.PI * v)})`; g.beginPath(); g.arc(x, y, 16 + az() * 10, 0, Math.PI * 2); g.fill();
  }
}

// ---------------------------------------------------------------- la grieta en el suelo entre él y su familia
export function grieta(g, x, y0, y1, u) {
  if (u <= 0) return;
  g.save(); g.strokeStyle = "#0a0606"; g.lineWidth = 14; g.lineCap = "round"; g.beginPath(); g.moveTo(x, y0);
  const pts = [[x - 20, y0 + 40], [x + 15, y0 + 90], [x - 10, y0 + 150], [x + 12, y1]]; const n = Math.floor(u * pts.length);
  for (let i = 0; i <= Math.min(n, pts.length - 1); i++) g.lineTo(pts[i][0], pts[i][1]); g.stroke(); g.restore();
}

// ---------------------------------------------------------------- el fuego del enojo en el pecho, que se calma en una luz azul
export function fuegoPecho(g, t, x, y, r, calma = 0) {
  const ca = su(calma);
  // fuego rojo
  if (ca < 1) {
    g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = 1 - ca;
    for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI - Math.PI, h = r * (0.8 + 0.4 * Math.sin(t * 12 + i * 1.7)); const fx = x + Math.cos(a) * r * 0.4; const fg = g.createRadialGradient(fx, y, 0, fx, y - h * 0.4, h); fg.addColorStop(0, "rgba(255,200,80,0.9)"); fg.addColorStop(0.5, "rgba(240,80,30,0.6)"); fg.addColorStop(1, "rgba(200,30,20,0)"); g.fillStyle = fg; g.beginPath(); g.ellipse(fx, y - h * 0.35, r * 0.28, h * 0.6, 0, 0, Math.PI * 2); g.fill(); }
    g.restore();
  }
  // la luz azul en calma
  if (ca > 0) { k.brillo(g, x, y, r * 2.6, "150,200,255", 0.8 * ca); g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(190,225,255,${0.7 * ca})`; g.beginPath(); g.arc(x, y, r * 0.35 * (1 + 0.05 * Math.sin(t * 3)), 0, Math.PI * 2); g.fill(); g.restore(); }
}

// ---------------------------------------------------------------- la corona del orgullo
export function corona(g, x, y, s, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= al;
  g.fillStyle = "#e8b84a"; g.beginPath(); g.moveTo(-70, 30); g.lineTo(-70, -20); g.lineTo(-40, 10); g.lineTo(0, -40); g.lineTo(40, 10); g.lineTo(70, -20); g.lineTo(70, 30); g.closePath(); g.fill();
  g.fillStyle = "#C9372C"; for (const px of [-40, 0, 40]) { g.beginPath(); g.arc(px, 18, 9, 0, Math.PI * 2); g.fill(); }
  g.restore();
}

// ---------------------------------------------------------------- un letrero de madera con texto
export function letrero(g, texto, x, y, s, rot = 0, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.globalAlpha *= al;
  g.fillStyle = "#6a4428"; k.redondo(g, -200, -60, 400, 120, 14); g.fill(); g.fillStyle = "#8a5a34"; k.redondo(g, -186, -48, 372, 96, 10); g.fill();
  g.fillStyle = "#f6efe2"; g.font = "800 46px Figtree"; g.textAlign = "center"; g.fillText(texto, 0, 16);
  g.restore();
}
