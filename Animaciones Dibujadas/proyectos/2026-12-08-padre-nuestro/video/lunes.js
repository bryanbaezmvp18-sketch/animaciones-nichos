// Las piezas de «Oración del lunes». Ella (chaqueta roja), su esposo y su hija.
import * as k from "#kit";
import * as de from "./deudas.js";
import * as fa from "./familia.js";
import * as mi from "./miedo.js";
import * as si from "./sigues.js";
import * as ca from "./calle.js";
import * as vi from "./viernes.js";
import * as tr_ from "./traicion.js";
const { suave: su, tramo: tr, mez: mz } = k;
export const { conCam, amanecer, lluvia, oscuro, corazonLuz, camaNoche, corazonesSuben, HIJA, abrazoLado, reloj, preguntas, pensamientos, nubeOscura, figuraLuz } = de;
export const { ESPOSO, MAMA, quien, confeti, salaDia } = fa;
export const { ella, ELLA, sombraMiedo, calendario } = mi;
export const { viento, gentePasa } = si;
export const { cupula } = ca;
export const { semana } = vi;
export const { saco } = tr_;
export const ellaPie = (g, t, x, suelo, esc, o = {}) => k.figura(g, x, suelo, { ...ELLA, ...o, ropa: { ...ELLA.ropa, ...(o.ropa || {}) }, t, esc });

// ---------------------------------------------------------------- la hoja «LUNES» con un sol que sale y una taza de café
export function calendarioLunes(g, t, x, y, s, sol = 1) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(Math.sin(t * 2) * 0.02);
  g.fillStyle = "rgba(0,0,0,0.4)"; k.redondo(g, -250, -290, 520, 600, 26); g.fill();
  g.fillStyle = "#f6efe2"; k.redondo(g, -260, -300, 520, 600, 26); g.fill();
  g.fillStyle = "#4f9690"; k.redondo(g, -260, -300, 520, 160, 26); g.fill(); g.fillRect(-260, -170, 520, 30);
  g.fillStyle = "#2a1a12"; for (const ax of [-150, 150]) { g.beginPath(); g.arc(ax, -300, 16, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = "#fff"; g.font = "800 90px Figtree"; g.textAlign = "center"; g.fillText("LUNES", 0, -195);
  // el sol que sale sobre una colina
  g.save(); g.beginPath(); g.rect(-220, -120, 440, 380); g.clip();
  const cg = g.createLinearGradient(0, -120, 0, 260); cg.addColorStop(0, "#9ad0f0"); cg.addColorStop(1, "#f6d090"); g.fillStyle = cg; g.fillRect(-220, -120, 440, 380);
  const sy = mz(200, 40, su(sol)); g.fillStyle = "#ffd060"; g.beginPath(); g.arc(0, sy, 70, 0, Math.PI * 2); g.fill(); k.brillo(g, 0, sy, 200, "255,214,120", 0.7 * sol);
  g.fillStyle = "#6a9a4a"; g.beginPath(); g.moveTo(-220, 260); g.quadraticCurveTo(0, 90, 220, 260); g.fill();
  g.restore();
  g.restore();
}

// ---------------------------------------------------------------- la ventana de la mañana: las cortinas se abren y entra el sol
export function ventanaManana(g, t, abre = 1) {
  oscuro(g, "#3a2a24", "#120a08");
  const X = 300, Y = 380, W = 480, H = 760;
  g.save(); g.beginPath(); g.rect(X, Y, W, H); g.clip();
  const cg = g.createLinearGradient(0, Y, 0, Y + H); cg.addColorStop(0, "#f6b070"); cg.addColorStop(1, "#ffe6b0"); g.fillStyle = cg; g.fillRect(X, Y, W, H);
  g.fillStyle = "#ffe080"; g.beginPath(); g.arc(X + W / 2, Y + H * 0.62, 90, 0, Math.PI * 2); g.fill(); k.brillo(g, X + W / 2, Y + H * 0.62, 400, "255,214,120", 0.8);
  g.fillStyle = "#6a8a5a"; g.beginPath(); g.moveTo(X, Y + H); g.quadraticCurveTo(X + W / 2, Y + H * 0.7, X + W, Y + H); g.fill();
  g.restore();
  g.strokeStyle = "#5a3a26"; g.lineWidth = 22; g.strokeRect(X, Y, W, H); g.lineWidth = 12; g.beginPath(); g.moveTo(X + W / 2, Y); g.lineTo(X + W / 2, Y + H); g.stroke();
  // las cortinas
  const a = su(abre) * W * 0.42;
  g.fillStyle = "#8a3a4a"; g.fillRect(X - 30, Y - 30, W / 2 + 30 - a, H + 60); g.fillRect(X + W / 2 + a, Y - 30, W / 2 + 30 - a, H + 60);
  g.fillStyle = "rgba(0,0,0,0.15)"; for (let i = 0; i < 5; i++) { g.fillRect(X - 30 + i * ((W / 2 - a) / 5), Y - 30, 8, H + 60); g.fillRect(X + W / 2 + a + i * ((W / 2 - a) / 5), Y - 30, 8, H + 60); }
  // el haz de sol que entra
  if (abre > 0) { g.save(); g.globalCompositeOperation = "lighter"; const hg = g.createLinearGradient(0, Y, 0, 1900); hg.addColorStop(0, `rgba(255,214,150,${0.35 * su(abre)})`); hg.addColorStop(1, "rgba(255,214,150,0)"); g.fillStyle = hg; g.beginPath(); g.moveTo(X + W / 2 - a, Y + H); g.lineTo(X + W / 2 + a, Y + H); g.lineTo(X + W / 2 + a + 260, 1920); g.lineTo(X + W / 2 - a - 260, 1920); g.closePath(); g.fill(); g.restore(); }
  g.fillStyle = "#1a100a"; g.fillRect(0, 1720, 1080, 200);
}

// ---------------------------------------------------------------- la casa de noche con las ventanas encendidas y una cúpula de luz
export function casaCalida(g, t, dom = 0) {
  const bg = g.createLinearGradient(0, 0, 0, 1900); bg.addColorStop(0, "#1a1a3a"); bg.addColorStop(1, "#3a2a40"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 30; i++) k.brillo(g, (i * 137) % 1080, (i * 71) % 800, 10, "255,255,255", 0.6);
  g.fillStyle = "#14101c"; g.fillRect(0, 1650, 1080, 270);
  g.fillStyle = "#3a2a30"; g.fillRect(260, 1100, 560, 560); g.fillStyle = "#2a1c22"; g.beginPath(); g.moveTo(220, 1110); g.lineTo(540, 840); g.lineTo(860, 1110); g.closePath(); g.fill();
  for (const [wx, wy] of [[320, 1200], [620, 1200]]) { g.fillStyle = "#ffd9a0"; g.fillRect(wx, wy, 140, 140); k.brillo(g, wx + 70, wy + 70, 200, "255,214,150", 0.7); }
  g.fillStyle = "#5a3a26"; g.fillRect(490, 1440, 100, 210); g.fillStyle = "#ffd9a0"; g.fillRect(500, 1450, 80, 70);
  // las siluetas de la familia en la ventana
  g.fillStyle = "#3a2418"; g.beginPath(); g.arc(370, 1260, 22, 0, Math.PI * 2); g.fill(); g.fillRect(350, 1282, 40, 58); g.beginPath(); g.arc(415, 1290, 14, 0, Math.PI * 2); g.fill(); g.fillRect(403, 1304, 24, 36);
  g.beginPath(); g.arc(690, 1255, 24, 0, Math.PI * 2); g.fill(); g.fillRect(668, 1279, 44, 61);
  cupula(g, t, 540, 1650, 520, dom);
}

// ---------------------------------------------------------------- los regalos sorpresa con un signo de pregunta
export function sorpresas(g, t, cx, cy, u) {
  const P = [[-280, -60, 0.9], [0, -160, 1.1], [280, -40, 0.85]];
  P.forEach(([dx, dy, s], i) => {
    const a = su(tr(u, i * 0.2, i * 0.2 + 0.4)); if (a <= 0) return;
    const x = cx + dx, y = cy + dy + Math.sin(t * 2 + i) * 10;
    g.save(); g.translate(x, y); g.scale(s * a, s * a);
    g.fillStyle = ["#C9372C", "#4f9690", "#e0a040"][i]; g.fillRect(-70, -60, 140, 120); g.fillStyle = "#f2d088"; g.fillRect(-12, -60, 24, 120); g.fillRect(-70, -12, 140, 24);
    g.beginPath(); g.ellipse(-24, -72, 26, 14, -0.5, 0, Math.PI * 2); g.ellipse(24, -72, 26, 14, 0.5, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#fff"; g.font = "800 70px Figtree"; g.textAlign = "center"; g.fillText("?", 0, -110);
    g.restore();
  });
}

// ---------------------------------------------------------------- el cruce con dos letreros (la buena decisión se ilumina)
export function cruce(g, t, elige = 0) {
  oscuro(g, "#3a2a2a", "#0e0808");
  g.fillStyle = "#4a3a30"; g.beginPath(); g.moveTo(420, 1920); g.lineTo(660, 1920); g.lineTo(560, 1500); g.lineTo(520, 1500); g.fill();
  g.fillStyle = "#2a2028"; g.beginPath(); g.moveTo(520, 1500); g.lineTo(560, 1500); g.lineTo(200, 1100); g.lineTo(150, 1100); g.fill();
  g.fillStyle = k.mezColor("#4a3a30", "#c89a5a", elige); g.beginPath(); g.moveTo(520, 1500); g.lineTo(560, 1500); g.lineTo(940, 1100); g.lineTo(880, 1100); g.fill();
  k.brillo(g, 910, 1100, 500, "255,214,150", 0.8 * elige);
  g.fillStyle = "#4a2e1e"; g.fillRect(530, 1180, 18, 340);
}

// ---------------------------------------------------------------- las casitas que se encienden (cada persona que escucha esta oración)
export function casitas(g, t, u) {
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#1a1a3a"); bg.addColorStop(1, "#4a2a40"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  const az = k.azar(97); const filas = 6, cols = 5;
  for (let j = 0; j < filas; j++) for (let i = 0; i < cols; i++) {
    const x = 120 + i * 210 + (j % 2) * 60, y = 700 + j * 190, s = 0.6 + j * 0.08, d = az();
    const on = su(tr(u, d * 0.8, d * 0.8 + 0.2));
    g.save(); g.translate(x, y); g.scale(s, s);
    g.fillStyle = "#2a2030"; g.fillRect(-60, -40, 120, 100); g.beginPath(); g.moveTo(-75, -38); g.lineTo(0, -100); g.lineTo(75, -38); g.closePath(); g.fill();
    g.fillStyle = k.mezColor("#1a1420", "#ffd9a0", on); g.fillRect(-36, -14, 30, 30); g.fillRect(8, -14, 30, 30);
    g.restore();
    if (on > 0) { k.brillo(g, x, y, 120 * s, "255,214,150", 0.6 * on); g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = `rgba(255,226,170,${0.25 * on})`; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y - 60 * s); g.lineTo(540, 120); g.stroke(); g.restore(); }
  }
  k.brillo(g, 540, 120, 500, "255,226,170", 0.6 * su(u));
}
