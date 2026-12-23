// Las piezas de «Padre nuestro… tu historia todavía puede tener capítulos maravillosos». Ella (suéter verde agua, pelo
// recogido) reza el Padre nuestro; luego un hombre que cae y se levanta. De día, con luz dorada y amaneceres.
import * as k from "#kit";
import * as n from "./noche.js";
import * as si from "./sigues.js";
import * as pz from "./piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
export * from "./noche.js";
export const deseos = si.deseos, amiga = pz.AMIGA;

export const ELLA = { tipo: "mujer", pelo: "moño", ropa: { chaqueta: "#3f8a7a", chaqueta2: "#2a6256", claro: "#6ab8a6", pelo: "#3a2418" } };
export const ella = (g, t, x, suelo, esc, o = {}) => n.quien(g, t, ELLA, x, suelo, esc, o);
export const HIJO = { tipo: "nino" };

// ---------------------------------------------------------------- calor dorado
export const dorado = (g, al = 0.25) => { g.save(); g.globalCompositeOperation = "soft-light"; g.fillStyle = `rgba(255,180,90,${al})`; g.fillRect(0, 0, 1080, 1920); g.restore(); };

// ---------------------------------------------------------------- un pueblito en fila (casitas), con suelo
export function pueblito(g, t, y, luz = 1) {
  g.fillStyle = "#3a2e3e"; g.beginPath(); g.moveTo(0, y + 10); g.quadraticCurveTo(540, y - 60, 1080, y + 10); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.fill();
  [[120, 0.75], [330, 1.0], [560, 0.85], [780, 1.05], [980, 0.8]].forEach(([x, s]) => n.casita(g, x, y + 10 - (1 - Math.abs(x - 540) / 540) * 40, s, luz));
}

// ---------------------------------------------------------------- un libro grande abierto; pasa (0..1) una hoja; brillo
export function libroAbierto(g, t, x, y, s, pasa = 0, brillo = 0) {
  if (brillo > 0) { k.brillo(g, x, y - 60 * s, 700 * s, "255,214,150", 0.7 * brillo); k.rayosLuz(g, t, x, y - 40 * s, 0, 500 * s, 900 * s, 0.6 * brillo); }
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "#5a2418"; k.redondo(g, -440, -260, 880, 540, 24); g.fill();
  for (const sx of [-1, 1]) {
    g.fillStyle = "#f4ead2"; g.beginPath(); g.moveTo(0, -230); g.quadraticCurveTo(sx * 200, -270, sx * 420, -240); g.lineTo(sx * 420, 250); g.quadraticCurveTo(sx * 200, 220, 0, 250); g.closePath(); g.fill();
    g.strokeStyle = "rgba(120,90,60,0.35)"; g.lineWidth = 6; for (let i = 0; i < 7; i++) { const yy = -160 + i * 52; g.beginPath(); g.moveTo(sx * 60, yy); g.lineTo(sx * (i === 6 ? 220 : 370), yy + 6); g.stroke(); }
  }
  // la hoja que pasa (de derecha a izquierda)
  if (pasa > 0 && pasa < 1) { const a = Math.PI * pasa, w = 420 * Math.cos(a); g.fillStyle = "#fffaf0"; g.beginPath(); g.moveTo(0, -230); g.quadraticCurveTo(w * 0.5, -270 - 60 * Math.sin(a), w, -240); g.lineTo(w, 250); g.quadraticCurveTo(w * 0.5, 220 - 40 * Math.sin(a), 0, 250); g.closePath(); g.fill(); g.strokeStyle = "rgba(120,90,60,0.3)"; g.lineWidth = 3; g.stroke(); }
  g.fillStyle = "rgba(90,50,30,0.35)"; g.fillRect(-6, -230, 12, 480);
  g.restore();
}

// ---------------------------------------------------------------- una burbuja de sueño (con una casita dentro)
export function sueno(g, t, x, y, r, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.globalAlpha *= al;
  const bg = g.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); bg.addColorStop(0, "rgba(255,236,200,0.35)"); bg.addColorStop(1, "rgba(255,214,150,0.08)");
  g.fillStyle = bg; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "rgba(255,236,200,0.8)"; g.lineWidth = 5; g.stroke();
  g.save(); g.beginPath(); g.arc(x, y, r - 6, 0, Math.PI * 2); g.clip(); n.casita(g, x, y + r * 0.45, r / 300, 1); g.restore();
  g.restore();
}
