// Las piezas de «Señor, devuélveme la alegría». Él (chaqueta roja) de adulto, cansado de fingir, y el niño que fue (la
// misma chaqueta roja), que reía por todo. Su esposa y su hija. Fondos ilustrados (k.fondoFoto).
import * as k from "#kit";
import * as di from "./diciembre.js";
import * as eb from "./estoybien.js";
import * as ca from "./cansado.js";
const { suave: su, tramo: tr, mez: mz } = k;
export const { EL, el, elCara, oscuro, corazonLuz, corazonesSuben, reloj, cupula, figuraLuz, fondo, quien, ESPOSA, HIJA, lluvia, confeti, motivo, luces } = di;
export const mascaraRota = eb.mascaraRota, facturas = ca.facturas;
export const NINO = { tipo: "nino", ropa: { chaqueta: "#C9372C", chaqueta2: "#7a221b", claro: "#ef6a55" } };
export const JOVEN = { tipo: "joven", ropa: { chaqueta: "#C9372C", chaqueta2: "#7a221b", claro: "#ef6a55" } };
export const nino = (g, t, x, suelo, esc, o = {}) => quien(g, t, NINO, x, suelo, esc, o);
export const sepia = (g, al = 0.4) => { g.save(); g.globalCompositeOperation = "color"; g.fillStyle = `rgba(170,120,60,${al})`; g.fillRect(0, 0, 1080, 1920); g.restore(); };
export const gris = (g, al = 1) => { if (al <= 0.003) return; g.save(); g.globalCompositeOperation = "saturation"; g.fillStyle = `rgba(128,128,128,${al})`; g.fillRect(0, 0, 1080, 1920); g.restore(); };

// ---------------------------------------------------------------- una cometa que vuela
export function cometa(g, t, x, y, s, mano) {
  const cx = x + Math.sin(t * 1.3) * 30, cy = y + Math.cos(t * 1.7) * 20;
  if (mano) { g.strokeStyle = "rgba(255,255,255,0.7)"; g.lineWidth = 2; g.beginPath(); g.moveTo(mano[0], mano[1]); g.quadraticCurveTo((mano[0] + cx) / 2 + 80, (mano[1] + cy) / 2 + 120, cx, cy + 70 * s); g.stroke(); }
  g.save(); g.translate(cx, cy); g.rotate(Math.sin(t * 2) * 0.15); g.scale(s, s);
  g.fillStyle = "#F2A65A"; g.beginPath(); g.moveTo(0, -90); g.lineTo(60, 0); g.lineTo(0, 70); g.lineTo(-60, 0); g.closePath(); g.fill();
  g.fillStyle = "#C9372C"; g.beginPath(); g.moveTo(0, -90); g.lineTo(60, 0); g.lineTo(0, 0); g.closePath(); g.fill(); g.beginPath(); g.moveTo(0, 70); g.lineTo(-60, 0); g.lineTo(0, 0); g.closePath(); g.fill();
  g.strokeStyle = "#f6f0e2"; g.lineWidth = 3; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(Math.sin(t * 4 + i) * 10, 70 + i * 34); g.lineTo(Math.sin(t * 4 + i + 1) * 10, 100 + i * 34); g.stroke(); }
  g.restore();
}

// ---------------------------------------------------------------- burbujas de jabón
export function burbujas(g, t, x, y, u, n = 14) {
  const az = k.azar(61);
  for (let i = 0; i < n; i++) {
    const d = az() * 1.2, v = tr(u * 2.4, d, d + 1.2); if (v <= 0 || v >= 1) continue;
    const bx = x + (az() - 0.3) * 500 * v + Math.sin(t * 2 + i) * 20, by = y - v * 700, r = 16 + az() * 30;
    g.save(); g.globalAlpha = Math.sin(Math.PI * v);
    g.strokeStyle = "rgba(220,240,255,0.85)"; g.lineWidth = 3; g.beginPath(); g.arc(bx, by, r, 0, Math.PI * 2); g.stroke();
    g.fillStyle = "rgba(180,220,255,0.15)"; g.fill();
    g.fillStyle = "rgba(255,255,255,0.8)"; g.beginPath(); g.arc(bx - r * 0.35, by - r * 0.35, r * 0.18, 0, Math.PI * 2); g.fill();
    g.restore();
  }
}

// ---------------------------------------------------------------- mariposas de luz
export function mariposas(g, t, x, y, al = 1, n = 6) {
  if (al <= 0.003) return;
  const az = k.azar(73), cols = ["#F2A65A", "#ffd9a0", "#f08aaa", "#9ad0f0"];
  for (let i = 0; i < n; i++) {
    const fx = x + Math.sin(t * 0.8 + i * 2) * (180 + az() * 200), fy = y + Math.cos(t * 0.6 + i) * (140 + az() * 160) - i * 40;
    const aleta = Math.abs(Math.sin(t * 12 + i));
    g.save(); g.translate(fx, fy); g.globalAlpha = al; g.fillStyle = cols[i % 4];
    for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(sx * 16 * aleta, -6, 18 * aleta + 3, 24, sx * 0.4, 0, Math.PI * 2); g.fill(); g.beginPath(); g.ellipse(sx * 12 * aleta, 14, 12 * aleta + 2, 14, -sx * 0.4, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = "#3a2a20"; g.fillRect(-2, -16, 4, 34);
    g.restore();
    k.brillo(g, fx, fy, 50, "255,214,150", 0.5 * al);
  }
}

// ---------------------------------------------------------------- un espejo; dentro(g) dibuja el reflejo
export function espejo(g, t, x, y, w, h, dentro) {
  g.fillStyle = "#6a4428"; k.redondo(g, x - w / 2 - 24, y - h / 2 - 24, w + 48, h + 48, 60); g.fill();
  g.save(); k.redondo(g, x - w / 2, y - h / 2, w, h, 44); g.clip();
  const bg = g.createLinearGradient(0, y - h / 2, 0, y + h / 2); bg.addColorStop(0, "#cfe0e8"); bg.addColorStop(1, "#8aa8b8"); g.fillStyle = bg; g.fillRect(x - w / 2, y - h / 2, w, h);
  dentro(g);
  g.fillStyle = "rgba(255,255,255,0.12)"; g.beginPath(); g.moveTo(x - w / 2, y - h / 2 + 100); g.lineTo(x - w / 2 + 120, y - h / 2); g.lineTo(x - w / 2 + 200, y - h / 2); g.lineTo(x - w / 2, y - h / 2 + 200); g.fill();
  g.restore();
}

// ---------------------------------------------------------------- una foto enmarcada con un fondo ilustrado (recuerdos vividos)
export function foto(g, t, x, y, s, nombre, rot = 0, al = 1, { gris: gr = 0 } = {}) {
  if (al <= 0.003) return;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.globalAlpha *= al;
  g.fillStyle = "rgba(0,0,0,0.35)"; g.fillRect(-150, -170, 310, 360);
  g.fillStyle = "#f6f0e2"; g.fillRect(-160, -180, 320, 360);
  g.save(); g.beginPath(); g.rect(-140, -160, 280, 260); g.clip();
  g.translate(0, -30); g.scale(0.3, 0.3); k.fondoFoto(g, nombre, { x: 1080, y: 1920, z: 1 });
  g.restore();
  if (gr > 0) { g.save(); g.globalCompositeOperation = "saturation"; g.fillStyle = `rgba(128,128,128,${gr})`; g.fillRect(-140, -160, 280, 260); g.restore(); }
  g.restore();
}

// ---------------------------------------------------------------- nubes oscuras de preocupaciones con palabras
export function nubesPreocupacion(g, t, cx, cy, al, palabras = ["Deudas", "Trabajo", "Miedo", "Problemas"], aleja = 0) {
  if (al <= 0.003) return;
  palabras.forEach((w, i) => {
    const a = (i / palabras.length) * Math.PI * 2 + t * 0.3, r = 260 + aleja * 500;
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.45 - 60;
    g.save(); g.globalAlpha = al * (1 - aleja);
    g.fillStyle = "rgba(40,40,56,0.92)"; for (const [dx, dy, rr] of [[-60, 0, 50], [0, -24, 62], [60, 0, 50], [0, 20, 52]]) { g.beginPath(); g.arc(x + dx, y + dy, rr, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = "#d8d8e8"; g.font = "800 34px Figtree"; g.textAlign = "center"; g.fillText(w, x, y + 12);
    g.restore();
  });
}

// ---------------------------------------------------------------- la caja oscura de sus tristezas
export function cajaTriste(g, t, x, y, s, deshace = 0) {
  const al = 1 - su(tr(deshace, 0.2, 0.9));
  if (al > 0.01) {
    g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= al;
    g.fillStyle = "#2a2632"; g.fillRect(-120, -100, 240, 180); g.fillStyle = "#3a3444"; g.beginPath(); g.moveTo(-120, -100); g.lineTo(-90, -140); g.lineTo(150, -140); g.lineTo(120, -100); g.fill();
    g.fillStyle = "#c8c0d8"; g.font = "800 30px Figtree"; g.textAlign = "center"; g.fillText("Tristezas", 0, -30); g.fillText("Miedos", 0, 20);
    g.restore();
  }
  if (deshace > 0) { const az = k.azar(91); for (let i = 0; i < 40; i++) { const v = tr(deshace, az() * 0.4, 0.6 + az() * 0.4); if (v <= 0 || v >= 1) continue; k.brillo(g, x + (az() - 0.5) * 260 * s, y - v * 600 - az() * 80, 12, "255,226,170", Math.sin(Math.PI * v)); } }
}

// ---------------------------------------------------------------- una taza de café humeante
export function taza(g, t, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "#f6f0e2"; g.beginPath(); g.moveTo(-50, -60); g.lineTo(50, -60); g.lineTo(40, 30); g.lineTo(-40, 30); g.closePath(); g.fill();
  g.strokeStyle = "#f6f0e2"; g.lineWidth = 12; g.beginPath(); g.arc(56, -18, 22, -1.2, 1.2); g.stroke();
  g.fillStyle = "#5a3a22"; g.fillRect(-46, -60, 92, 12);
  g.strokeStyle = "rgba(255,255,255,0.45)"; g.lineWidth = 5; g.lineCap = "round"; for (let i = 0; i < 3; i++) { g.beginPath(); for (let j = 0; j <= 10; j++) { const yy = -70 - j * 12, xx = -20 + i * 20 + Math.sin(t * 3 + j * 0.6 + i) * 8; j ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); }
  g.restore();
}
