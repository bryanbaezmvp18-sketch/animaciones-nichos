// Las piezas de «Buenas noches, Señor: solo te pido paz». Él (suéter azul grisáceo) termina el día y ora en su cuarto
// de noche; su esposa y su hija. Noche azul con luz de lámpara, que acaba en un amanecer dorado.
import * as k from "#kit";
import * as pz from "./piezas.js";
import * as mi from "./miedo.js";
import * as di from "./diciembre.js";
import * as ca from "./calle.js";
import * as fa from "./familia.js";
import * as m from "./mundo.js";
const { suave: su, tramo: tr, mez: mz } = k;
export const { oscuro, corazonLuz, corazonesSuben, fondo, quien, frio, corazonesViajan, cajas, lluvia } = pz;
export const cupula = ca.cupula, pensamientos = mi.pensamientos, nubeOscura = mi.nubeOscura, bateria = di.bateria, abrazoLado = fa.abrazoLado;

export const EL = { tipo: "hombre", ropa: { chaqueta: "#55688c", chaqueta2: "#3a4a68", claro: "#8a9cc4" } };
export const ESPOSA = { tipo: "mujer", pelo: "largo", ropa: { chaqueta: "#b0607a", chaqueta2: "#804458", claro: "#d890a8", pelo: "#2a1a12" } };
export const HIJA = { tipo: "nina" };
export const el = (g, t, x, suelo, esc, o = {}) => quien(g, t, EL, x, suelo, esc, o);

// ---------------------------------------------------------------- un velo arriba para que se lean los subtítulos
export const velo = (g, al = 0.6) => { const vg = g.createLinearGradient(0, 0, 0, 640); vg.addColorStop(0, `rgba(10,12,24,${al})`); vg.addColorStop(1, "rgba(10,12,24,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 640); };
// ---------------------------------------------------------------- tono de noche (azul)
export const noche = (g, al = 0.3) => { g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = `rgba(90,110,190,${al})`; g.fillRect(0, 0, 1080, 1920); g.restore(); };
// ---------------------------------------------------------------- cámara: escala alrededor de un punto
export const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
export const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };

// ---------------------------------------------------------------- estrellitas que titilan
export function titilan(g, t, { n = 40, y0 = 0, y1 = 900, al = 1, semilla = 5 } = {}) {
  const az = k.azar(semilla);
  for (let i = 0; i < n; i++) { const x = az() * 1080, y = y0 + az() * (y1 - y0), s = 2 + az() * 4; k.brillo(g, x, y, s * 4, "220,230,255", al * (0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * (1 + az() * 2) + i)))); }
}

// ---------------------------------------------------------------- la luna
export function luna(g, t, x, y, r, al = 1) {
  k.brillo(g, x, y, r * 5, "200,215,255", 0.5 * al);
  g.save(); g.globalAlpha *= al; const lg = g.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); lg.addColorStop(0, "#fffbe8"); lg.addColorStop(1, "#d8d4c0"); g.fillStyle = lg; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  g.fillStyle = "rgba(160,150,130,0.25)"; for (const [a, b, c] of [[-0.3, 0.2, 0.18], [0.25, -0.2, 0.12], [0.1, 0.4, 0.1]]) { g.beginPath(); g.arc(x + a * r, y + b * r, c * r, 0, Math.PI * 2); g.fill(); }
  g.restore();
}

// ---------------------------------------------------------------- las preocupaciones: nubecitas oscuras que viajan de A a B y se vuelven luz
export function nubecitas(g, t, [x0, y0], [x1, y1], u, { n = 6, r = 60, dorado = 1 } = {}) {
  for (let i = 0; i < n; i++) {
    const d = i / n * 0.45, v = su(tr(u, d, d + 0.55)); if (v <= 0) continue;
    const ox = (i % 3 - 1) * 180 * (1 - v), x = mz(x0 + ox, x1 + (i - n / 2) * 20, v) + Math.sin(t * 2 + i) * 20, y = mz(y0 - (i % 2) * 80, y1, v) - Math.sin(Math.PI * v) * 60;
    const al = v < 0.85 ? 1 : 1 - (v - 0.85) / 0.15;
    if (v < 0.85) nubeOscura(g, t, x, y, r * (1 - 0.4 * v), al * 0.95);
    k.brillo(g, x, y, r * 2.2, "255,214,150", dorado * Math.max(0, (v - 0.6) / 0.4) * 0.9);
  }
}

// ---------------------------------------------------------------- un cuarto de noche dibujado (pared, ventana con luna, cama, mesita, lámpara)
export function cuartoNoche(g, t, { lampara = 1, luna: lu = 1, cama = true } = {}) {
  oscuro(g, "#232845", "#0a0b16");
  g.fillStyle = "#1a1f36"; g.fillRect(0, 1180, 1080, 740);
  // ventana
  g.fillStyle = "#0e1530"; g.fillRect(560, 360, 400, 520);
  titilan(g, t, { n: 14, y0: 380, y1: 860, al: 0.8, semilla: 9 }); g.save(); g.beginPath(); g.rect(560, 360, 400, 520); g.clip(); luna(g, t, 860, 480, 50, lu); g.restore();
  g.strokeStyle = "#3a3450"; g.lineWidth = 20; g.strokeRect(560, 360, 400, 520); g.beginPath(); g.moveTo(760, 360); g.lineTo(760, 880); g.moveTo(560, 620); g.lineTo(960, 620); g.stroke();
  g.fillStyle = "#4a4060"; g.fillRect(530, 880, 460, 26);
  // haz de luna
  g.save(); g.globalCompositeOperation = "lighter"; const hg = g.createLinearGradient(760, 620, 500, 1700); hg.addColorStop(0, `rgba(150,170,255,${0.16 * lu})`); hg.addColorStop(1, "rgba(150,170,255,0)"); g.fillStyle = hg; g.beginPath(); g.moveTo(560, 620); g.lineTo(960, 620); g.lineTo(820, 1800); g.lineTo(160, 1800); g.closePath(); g.fill(); g.restore();
  if (cama) {
    g.fillStyle = "#3a2a36"; k.redondo(g, -40, 1060, 560, 300, 30); g.fill();
    g.fillStyle = "#e8e2f0"; k.redondo(g, 20, 1200, 300, 120, 50); g.fill();
    g.fillStyle = "#4a5a8a"; k.redondo(g, -40, 1300, 720, 260, 40); g.fill(); g.fillStyle = "#3a4a76"; g.fillRect(-40, 1500, 720, 220);
  }
  // mesita y lámpara
  g.fillStyle = "#3a2a20"; g.fillRect(760, 1360, 220, 360); g.fillStyle = "#2a1e16"; g.fillRect(760, 1360, 220, 24);
  g.fillStyle = "#8a6a4a"; g.fillRect(860, 1250, 20, 110);
  g.fillStyle = lampara > 0.5 ? "#f2d49a" : "#8a7a6a"; g.beginPath(); g.moveTo(800, 1250); g.lineTo(940, 1250); g.lineTo(910, 1150); g.lineTo(830, 1150); g.closePath(); g.fill();
  k.luzCalida(g, 870, 1230, 760, 0.85 * lampara);
  g.fillStyle = "#0a0a12"; g.fillRect(0, 1720, 1080, 200);
}

// ---------------------------------------------------------------- letras Z que suben (duerme)
export function zzz(g, t, x, y, al = 1) {
  if (al <= 0.003) return;
  for (let i = 0; i < 3; i++) { const v = (t * 0.45 + i / 3) % 1; g.save(); g.globalAlpha = al * Math.sin(Math.PI * v); g.fillStyle = "#e8ecff"; g.font = `800 ${50 + v * 50}px Figtree`; g.textAlign = "center"; g.fillText("Z", x + v * 120 + Math.sin(t * 2 + i) * 15, y - v * 260); g.restore(); }
}

// ---------------------------------------------------------------- una casita de noche (x, y = el suelo en el centro)
export function casita(g, x, y, s, luz = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "#3a3048"; g.fillRect(-150, -200, 300, 200);
  g.fillStyle = "#5a3a3a"; g.beginPath(); g.moveTo(-185, -195); g.lineTo(0, -340); g.lineTo(185, -195); g.closePath(); g.fill();
  g.fillStyle = "#2a1e16"; g.fillRect(-30, -110, 60, 110);
  g.fillStyle = `rgba(255,210,130,${0.4 + 0.6 * luz})`; g.fillRect(-120, -160, 66, 56); g.fillRect(54, -160, 66, 56);
  g.restore();
  k.luzCalida(g, x, y - 140 * s, 260 * s, 0.6 * luz);
}

// ---------------------------------------------------------------- la almohada grande (de cerca)
export function almohada(g, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.ellipse(0, 150, 460, 60, 0, 0, Math.PI * 2); g.fill();
  const ag = g.createRadialGradient(-120, -80, 40, 0, 0, 520); ag.addColorStop(0, "#fbf8ff"); ag.addColorStop(0.6, "#dcd6ec"); ag.addColorStop(1, "#9a94b8");
  g.fillStyle = ag; g.beginPath(); g.moveTo(-440, -120); g.quadraticCurveTo(0, -200, 440, -120); g.quadraticCurveTo(500, 0, 440, 130); g.quadraticCurveTo(0, 190, -440, 130); g.quadraticCurveTo(-500, 0, -440, -120); g.closePath(); g.fill();
  g.strokeStyle = "rgba(120,110,150,0.4)"; g.lineWidth = 6; g.beginPath(); g.moveTo(-380, 0); g.quadraticCurveTo(0, 40, 380, 0); g.stroke();
  g.restore();
}

// ---------------------------------------------------------------- un par de manos de luz que reciben, desde arriba
export function manosArriba(g, x, y, esc, al = 1) {
  m.manoLuz(g, x - 150 * esc, y, esc, Math.PI + 0.35, al);
  m.manoLuz(g, x + 150 * esc, y, esc, Math.PI - 0.35, al);
}
// ---------------------------------------------------------------- un par de manos de luz que sostienen, desde abajo
export function manosAbajo(g, x, y, esc, al = 1) {
  m.manoLuz(g, x - 140 * esc, y, esc, -0.5, al);
  m.manoLuz(g, x + 140 * esc, y, esc, 0.5, al);
}
