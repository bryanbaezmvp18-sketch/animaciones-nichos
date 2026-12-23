// Las piezas de «Después de una traición». Ella (chaqueta roja) y la amiga que la traiciona (verde, pelo corto).
import * as k from "#kit";
import * as mi from "./miedo.js";
import * as si from "./sigues.js";
import * as pr from "./proceso.js";
import * as co from "./corazon.js";
const { suave: su, tramo: tr, mez: mz } = k;
export const { ella, ELLA, conCam, amanecer, lluvia, nubeOscura } = mi;
export const { oscuro, espejo, camaNoche } = si;
export const { confeti, corazonesSuben, libroHistoria, estanteria } = pr;
export const AMIGA = { tipo: "mujer", pelo: "corto", ropa: { chaqueta: "#2F6F6A", chaqueta2: "#1f4a47", claro: "#4f9690", pelo: "#4a2a1a" } };
export const corazon = co.corazon, saco = co.saco;

// la amiga (o ella) con los pies en (x, suelo)
export const amiga = (g, t, x, suelo, esc, o = {}) => k.figura(g, x, suelo, { ...AMIGA, ...o, ropa: { ...AMIGA.ropa, ...(o.ropa || {}) }, t, esc });
export const ellaPie = (g, t, x, suelo, esc, o = {}) => k.figura(g, x, suelo, { ...ELLA, ...o, ropa: { ...ELLA.ropa, ...(o.ropa || {}) }, t, esc });

// ---------------------------------------------------------------- un corazón pequeño de luz (el que ella entrega)
export function corazonLuz(g, x, y, r, { grieta = 0, oscuro: os = 0, al = 1 } = {}) {
  if (al <= 0.003) return;
  g.save(); g.globalAlpha *= al; g.translate(x, y); g.scale(r / 50, r / 50);
  const col = k.mezColor ? k.mezColor("#ef4a4a", "#4a3a3e", os) : "#ef4a4a";
  const parte = (sd) => { g.beginPath(); g.moveTo(0, 40); g.bezierCurveTo(-70 * sd, -10, -40 * sd, -70, 0, -30); g.lineTo(-6 * sd, -6); g.lineTo(6 * sd, 10); g.lineTo(0, 40); g.fill(); };
  g.fillStyle = col;
  for (const sd of [1, -1]) { g.save(); g.translate(sd * grieta * 14, grieta * grieta * 20); g.rotate(-sd * grieta * 0.3); parte(sd); g.restore(); }
  g.restore();
  if (os < 0.5) k.brillo(g, x, y, r * 3, "255,140,120", 0.6 * al * (1 - grieta));
}

// ---------------------------------------------------------------- las banderas rojas que no vio
export function banderas(g, t, cx, cy, u) {
  const P = [[-330, -260], [320, -300], [-380, 120], [360, 90], [-140, -420], [180, -440]];
  P.forEach(([dx, dy], i) => {
    const a = su(tr(u, i * 0.1, i * 0.1 + 0.3)); if (a <= 0) return;
    const x = cx + dx, y = cy + dy;
    g.save(); g.translate(x, y); g.scale(a, a); g.rotate(Math.sin(t * 2 + i) * 0.08);
    g.strokeStyle = "#3a2a20"; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 70); g.lineTo(0, -80); g.stroke();
    g.fillStyle = "#e0302a"; g.beginPath(); g.moveTo(0, -80); for (let j = 0; j <= 8; j++) g.lineTo(j * 12, -70 + Math.sin(t * 8 + j * 0.7 + i) * 6); for (let j = 8; j >= 0; j--) g.lineTo(j * 12, -20 + Math.sin(t * 8 + j * 0.7 + i) * 6); g.closePath(); g.fill();
    g.restore();
    k.brillo(g, x + 40, y - 50, 120, "255,90,80", 0.4 * a);
  });
}

// ---------------------------------------------------------------- la valla de luz (los límites)
export function valla(g, t, x0, x1, y, alto, u) {
  const n = 7;
  for (let i = 0; i < n; i++) {
    const a = su(tr(u, i / n * 0.6, i / n * 0.6 + 0.35)); if (a <= 0) continue;
    const x = mz(x0, x1, i / (n - 1));
    g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,214,150,${0.8 * a})`; g.fillRect(x - 8, y - alto * a, 16, alto * a); g.restore();
    k.brillo(g, x, y - alto * a, 90, "255,214,150", a);
  }
  const b = su(tr(u, 0.5, 1));
  if (b > 0) { g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = `rgba(255,226,170,${0.7 * b})`; g.lineWidth = 10; for (const h of [0.35, 0.75]) { g.beginPath(); g.moveTo(x0, y - alto * h); g.lineTo(mz(x0, x1, b), y - alto * h); g.stroke(); } g.restore(); }
}

// ---------------------------------------------------------------- la paloma de luz (el perdón que se suelta)
export function paloma(g, t, x, y, s, al = 1) {
  if (al <= 0.003) return;
  const bate = Math.sin(t * 10);
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= al; g.globalCompositeOperation = "lighter";
  g.fillStyle = "rgba(255,246,230,0.95)";
  g.beginPath(); g.ellipse(0, 0, 60, 26, -0.15, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(52, -16, 18, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.moveTo(66, -16); g.lineTo(84, -10); g.lineTo(66, -8); g.fill();
  g.beginPath(); g.moveTo(-50, 0); g.lineTo(-100, -20); g.lineTo(-96, 16); g.closePath(); g.fill();
  for (const sd of [1, 0.6]) { g.beginPath(); g.moveTo(-10, -10); g.quadraticCurveTo(-40, -90 * bate * sd - 20, -90, -110 * bate * sd - 10); g.quadraticCurveTo(-20, -50 * bate * sd, 20, -10); g.closePath(); g.fill(); }
  g.restore();
  k.brillo(g, x, y, 220 * s, "255,236,210", 0.6 * al);
}

// ---------------------------------------------------------------- la gema de su valor
export function gema(g, t, x, y, s, brillo = 1) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(Math.sin(t) * 0.05);
  const caras = [["#9ad8f0", [[-70, -20], [-40, -60], [0, -20]]], ["#c8f0ff", [[0, -20], [-40, -60], [40, -60]]], ["#6ab0d8", [[0, -20], [40, -60], [70, -20]]], ["#4a90c0", [[-70, -20], [0, -20], [0, 80]]], ["#3a78a8", [[0, -20], [70, -20], [0, 80]]]];
  for (const [c, pts] of caras) { g.fillStyle = c; g.beginPath(); pts.forEach(([px, py], i) => i ? g.lineTo(px, py) : g.moveTo(px, py)); g.closePath(); g.fill(); }
  g.restore();
  k.brillo(g, x, y, 300 * s, "200,235,255", 0.8 * brillo);
  for (let i = 0; i < 4; i++) { const a = t * 1.5 + i * Math.PI / 2; k.brillo(g, x + Math.cos(a) * 110 * s, y + Math.sin(a) * 80 * s, 40, "255,255,255", 0.7 * brillo * (0.5 + 0.5 * Math.sin(t * 4 + i))); }
}

// ---------------------------------------------------------------- un regalo en sus manos (sus buenas intenciones)
export function regalo(g, x, y, s, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.fillStyle = "#C9372C"; g.fillRect(-60, -50, 120, 100); g.fillStyle = "#ef6a55"; g.fillRect(-66, -66, 132, 24);
  g.fillStyle = "#f2d088"; g.fillRect(-10, -66, 20, 116);
  g.beginPath(); g.ellipse(-24, -78, 26, 14, -0.5, 0, Math.PI * 2); g.ellipse(24, -78, 26, 14, 0.5, 0, Math.PI * 2); g.fill();
  g.restore();
}

// ---------------------------------------------------------------- el corazón grande que se oscurece (o no) y se cura
export function corazonGrande(g, t, x, y, r, { grietas = 0, oscuro: os = 0, oro = 0, brillo = 0.5 } = {}) {
  corazon(g, t, x, y, r, { grietas, oro, brillo });
  if (os > 0) { g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = os * 0.8; g.fillStyle = "#3a3440"; g.beginPath(); g.arc(x, y, r * 1.25, 0, Math.PI * 2); g.fill(); g.restore();
    // las espinas de la amargura
    g.save(); g.strokeStyle = `rgba(40,30,34,${os})`; g.lineWidth = 8; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, r0 = r * 0.95, r1 = r0 + 60 * os; g.beginPath(); g.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0 * 0.9); g.lineTo(x + Math.cos(a + 0.08) * r1, y + Math.sin(a + 0.08) * r1 * 0.9); g.stroke(); } g.restore(); }
}

// ---------------------------------------------------------------- el cuaderno donde apunta lo aprendido
export function cuaderno(g, t, x, y, s, escribe = 0) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.08);
  g.fillStyle = "#3a5a8c"; k.redondo(g, -170, -120, 340, 240, 12); g.fill();
  g.fillStyle = "#f6efe0"; k.redondo(g, -160, -112, 320, 224, 8); g.fill();
  g.strokeStyle = "rgba(90,120,170,0.35)"; g.lineWidth = 2; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(-140, -80 + i * 30); g.lineTo(140, -80 + i * 30); g.stroke(); }
  g.strokeStyle = "#2a3a5a"; g.lineWidth = 4; const n = Math.floor(escribe * 5);
  for (let i = 0; i < 5; i++) { const fr = i < n ? 1 : i === n ? (escribe * 5) % 1 : 0; if (fr <= 0) continue; g.beginPath(); for (let xx = 0; xx <= 250 * fr; xx += 4) { const yy = -86 + i * 30 + Math.sin(xx * 0.3 + i) * 4; xx ? g.lineTo(-130 + xx, yy) : g.moveTo(-130, yy); } g.stroke(); }
  g.restore();
}
export const SOMBRA_R = mi.SOMBRA;
