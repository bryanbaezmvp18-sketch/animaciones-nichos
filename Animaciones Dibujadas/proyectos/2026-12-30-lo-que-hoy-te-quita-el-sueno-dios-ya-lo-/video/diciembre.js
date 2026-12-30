// Las piezas de «Gracias, Señor, por traerme hasta diciembre». Él (chaqueta roja) llega al último mes del año, cansado
// pero agradecido; su esposa y su hija. Fondos ilustrados (k.fondoFoto).
import * as k from "#kit";
import * as pa from "./padres.js";
import * as la from "./latinos.js";
import * as vo from "./volver.js";
import * as tr_ from "./traicion.js";
import * as mi from "./miedo.js";
import * as pr from "./proceso.js";
import * as fa from "./familia.js";
import * as pu from "./puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
export const { EL, el, elCara, oscuro, corazonLuz, corazonesSuben, reloj, cupula, figuraLuz, fondo, quien, celularGrande, fotoPadres } = pa;
export const { ESPOSA, HIJA } = la;
export const { vasija, lagrima } = vo;
export const regalo = tr_.regalo, lluvia = mi.lluvia, confeti = pr.confeti, hojasCalendario = fa.hojasCalendario, puerta = pu.puerta;

// ---------------------------------------------------------------- la hoja del calendario: «DICIEMBRE»
export function calendario(g, t, x, y, s, { mes = "DICIEMBRE", dia = "", al = 1, brillo = 0 } = {}) {
  if (al <= 0.003) return;
  if (brillo > 0) k.brillo(g, x, y, 420 * s, "255,214,150", 0.6 * brillo * al);
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= al;
  g.fillStyle = "rgba(0,0,0,0.35)"; k.redondo(g, -205, -235, 420, 490, 30); g.fill();
  g.fillStyle = "#f6f0e2"; k.redondo(g, -210, -250, 420, 490, 30); g.fill();
  g.fillStyle = "#C9372C"; k.redondo(g, -210, -250, 420, 130, 30); g.fill(); g.fillRect(-210, -160, 420, 40);
  g.fillStyle = "#3a2a20"; for (const xx of [-110, 110]) { g.fillRect(xx - 10, -280, 20, 60); }
  g.fillStyle = "#fff"; g.textAlign = "center"; g.font = "800 62px Figtree"; g.fillText(mes, 0, -162);
  if (dia) { g.fillStyle = "#3a2a20"; g.font = "800 230px Figtree"; g.fillText(dia, 0, 150); }
  else { g.fillStyle = "#3a2a20"; for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { const n = r * 7 + c - 1; if (n < 1 || n > 31) continue; g.globalAlpha = (n === 31 ? 1 : 0.55) * al; g.font = `${n === 31 ? 800 : 600} 34px Figtree`; g.fillText(String(n), -165 + c * 55, -50 + r * 58); } }
  g.restore();
}

// ---------------------------------------------------------------- una guirnalda de luces de Navidad
export function luces(g, t, y, al = 1, { x0 = -40, x1 = 1120, curva = 90 } = {}) {
  if (al <= 0.003) return;
  g.save(); g.globalAlpha *= al;
  g.strokeStyle = "#1e2a1e"; g.lineWidth = 5; g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo((x0 + x1) / 2, y + curva * 2, x1, y); g.stroke();
  const cols = ["255,90,80", "255,214,110", "110,200,140", "120,170,255"];
  for (let i = 0; i <= 14; i++) {
    const u = i / 14, bx = x0 + (x1 - x0) * u, by = y + curva * 2 * 2 * u * (1 - u) + 18;
    const c = cols[i % 4], on = 0.55 + 0.45 * Math.sin(t * 3 + i * 1.7);
    g.fillStyle = `rgb(${c})`; g.beginPath(); g.ellipse(bx, by, 11, 16, 0, 0, Math.PI * 2); g.fill();
    k.brillo(g, bx, by, 60, c, on * al);
  }
  g.restore();
}

// ---------------------------------------------------------------- la batería de sus fuerzas
export function bateria(g, x, y, s, nivel, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= al;
  g.fillStyle = "rgba(255,255,255,0.15)"; k.redondo(g, -150, -70, 300, 140, 26); g.fill();
  g.strokeStyle = "#f6f0e2"; g.lineWidth = 10; k.redondo(g, -150, -70, 300, 140, 26); g.stroke();
  g.fillStyle = "#f6f0e2"; k.redondo(g, 152, -28, 24, 56, 8); g.fill();
  const col = nivel < 0.25 ? "#d9443a" : nivel < 0.55 ? "#e8b84a" : "#4fb06a";
  g.fillStyle = col; k.redondo(g, -134, -54, Math.max(10, 268 * nivel), 108, 16); g.fill();
  g.restore();
  if (nivel > 0.6) k.brillo(g, x, y, 220 * s, "120,220,150", 0.5 * al);
}

// ---------------------------------------------------------------- la hoja de los sueños del año, tachados
export function suenos(g, t, x, y, s, tacha = 0, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.translate(x, y); g.rotate(-0.05); g.scale(s, s); g.globalAlpha *= al;
  g.fillStyle = "rgba(0,0,0,0.3)"; g.fillRect(-190, -250, 400, 520);
  g.fillStyle = "#f6f0e2"; g.fillRect(-200, -260, 400, 520);
  g.strokeStyle = "rgba(90,130,200,0.35)"; g.lineWidth = 3; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(-180, -150 + i * 50); g.lineTo(180, -150 + i * 50); g.stroke(); }
  g.fillStyle = "#3a2a20"; g.textAlign = "left"; g.font = "800 46px Figtree"; g.fillText("Mis sueños", -170, -185);
  const items = ["Casa propia", "Nuevo trabajo", "Viajar", "Ahorrar"];
  g.font = "600 40px Figtree";
  items.forEach((it, i) => {
    const yy = -110 + i * 100; g.fillStyle = "#3a2a20"; g.fillText("• " + it, -170, yy);
    const u = su(tr(tacha, i * 0.2, i * 0.2 + 0.3));
    if (u > 0) { g.strokeStyle = "#C9372C"; g.lineWidth = 7; g.lineCap = "round"; g.beginPath(); g.moveTo(-175, yy - 14); g.lineTo(-175 + 340 * u, yy - 10); g.stroke(); }
  });
  g.restore();
}

// ---------------------------------------------------------------- una tarjeta de luz con un motivo para agradecer
export function motivo(g, texto, x, y, al = 1, tam = 54) {
  if (al <= 0.003) return;
  k.brillo(g, x, y, 200, "255,214,150", 0.45 * al);
  g.save(); g.globalAlpha *= al; g.translate(x, y); g.scale(0.8 + 0.2 * al, 0.8 + 0.2 * al);
  g.font = `800 ${tam}px Figtree`; const w = g.measureText(texto).width + 70;
  g.fillStyle = "rgba(255,246,228,0.95)"; k.redondo(g, -w / 2, -48, w, 96, 48); g.fill();
  g.fillStyle = "#C9372C"; g.textAlign = "center"; g.fillText(texto, 0, 18);
  g.restore();
}

// ---------------------------------------------------------------- las cosas materiales (dinero, regalo, carro, casa) que se desvanecen
export function materiales(g, t, u) {
  const al = 1 - su(u);
  if (al <= 0.003) return;
  g.save(); g.globalAlpha *= al;
  const flota = (i) => Math.sin(t * 2 + i) * 14 - su(u) * 120;
  // billetes
  g.save(); g.translate(260, 620 + flota(0)); g.rotate(-0.2); for (let i = 0; i < 3; i++) { g.fillStyle = i % 2 ? "#5a9a5a" : "#6aa86a"; g.fillRect(-110 + i * 10, -55 + i * 10, 220, 110); g.fillStyle = "#3a7a3a"; g.beginPath(); g.arc(i * 10, i * 10, 30, 0, Math.PI * 2); g.fill(); } g.restore();
  // regalo
  regalo(g, 820, 640 + flota(1), 1.1, 0.12);
  // carro
  g.save(); g.translate(270, 1000 + flota(2)); g.fillStyle = "#5f84bb"; k.redondo(g, -150, -40, 300, 80, 30); g.fill(); k.redondo(g, -90, -100, 170, 70, 24); g.fill(); g.fillStyle = "#cfe4ff"; k.redondo(g, -75, -90, 65, 46, 10); g.fill(); k.redondo(g, 0, -90, 65, 46, 10); g.fill(); g.fillStyle = "#222"; for (const xx of [-90, 90]) { g.beginPath(); g.arc(xx, 42, 32, 0, Math.PI * 2); g.fill(); } g.restore();
  // casa grande
  g.save(); g.translate(820, 1020 + flota(3)); g.fillStyle = "#e8d2b0"; g.fillRect(-130, -80, 260, 170); g.fillStyle = "#C9372C"; g.beginPath(); g.moveTo(-160, -80); g.lineTo(0, -200); g.lineTo(160, -80); g.fill(); g.fillStyle = "#6a4428"; g.fillRect(-30, 10, 60, 80); g.fillStyle = "#ffd9a0"; g.fillRect(-105, -50, 55, 50); g.fillRect(50, -50, 55, 50); g.restore();
  g.restore();
}
