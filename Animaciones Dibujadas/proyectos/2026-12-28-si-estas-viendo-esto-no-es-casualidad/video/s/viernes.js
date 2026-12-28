// Las piezas de «Feliz viernes, estoy orgulloso de ti».
import * as k from "#kit";
import * as fa from "./familia.js";
import * as mi from "./miedo.js";
import * as si from "./sigues.js";
import * as tr_ from "./traicion.js";
import * as vo from "./volver.js";
const { suave: su, tramo: tr, mez: mz } = k;
export const { ella, ELLA, conCam, amanecer, lluvia, oscuro, corazonLuz, regalo, corazonesSuben, confeti, reloj, pensamientos, celularPeq, salaDia, camaNoche, quien, ESPOSO, HIJA, MAMA } = fa;
export const { burbujas } = mi;
export const { muro, colina, gentePasa, recuerdos, espejo } = si;
export const { saco } = tr_;
export const { lagrima } = vo;

// ---------------------------------------------------------------- la hoja de calendario «VIERNES»
export function calendarioViernes(g, t, x, y, s, rebota = 0) {
  g.save(); g.translate(x, y); g.scale(s * (1 + 0.08 * Math.sin(Math.PI * rebota)), s); g.rotate(Math.sin(t * 2) * 0.03);
  g.fillStyle = "rgba(0,0,0,0.4)"; k.redondo(g, -250, -290, 520, 600, 26); g.fill();
  g.fillStyle = "#f6efe2"; k.redondo(g, -260, -300, 520, 600, 26); g.fill();
  g.fillStyle = "#F2A65A"; k.redondo(g, -260, -300, 520, 160, 26); g.fill(); g.fillRect(-260, -170, 520, 30);
  g.fillStyle = "#2a1a12"; for (const ax of [-150, 150]) { g.beginPath(); g.arc(ax, -300, 16, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = "#fff"; g.font = "800 84px Figtree"; g.textAlign = "center"; g.fillText("VIERNES", 0, -195);
  g.fillStyle = "#3a2a20"; g.font = "800 280px Figtree"; g.fillText("☺".length ? "" : "", 0, 0);
  // una carita feliz grande dibujada
  g.strokeStyle = "#C9372C"; g.lineWidth = 22; g.lineCap = "round"; g.beginPath(); g.arc(0, 90, 120, 0.25, Math.PI - 0.25); g.stroke();
  g.fillStyle = "#C9372C"; for (const sd of [-1, 1]) { g.beginPath(); g.arc(sd * 70, 20, 22, 0, Math.PI * 2); g.fill(); }
  g.restore();
}

// ---------------------------------------------------------------- la lista de la semana: casillas marcadas y sin marcar
export function lista(g, t, x, y, s, u = 1) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.05);
  g.fillStyle = "rgba(0,0,0,0.4)"; g.fillRect(-250, -320, 520, 660);
  g.fillStyle = "#f6efe2"; g.fillRect(-260, -330, 520, 660);
  g.fillStyle = "#3a2a20"; g.font = "800 48px Figtree"; g.textAlign = "left"; g.fillText("Esta semana", -200, -250);
  const hecho = [true, false, true, false, false];
  hecho.forEach((h, i) => {
    const y0 = -160 + i * 100, a = su(tr(u, i * 0.15, i * 0.15 + 0.3));
    g.strokeStyle = "#3a2a20"; g.lineWidth = 6; g.strokeRect(-200, y0 - 30, 50, 50);
    g.fillStyle = "rgba(90,70,50,0.5)"; g.fillRect(-120, y0 - 10, 280 - (i % 3) * 50, 14);
    if (a > 0) {
      g.lineCap = "round"; g.lineWidth = 10;
      if (h) { g.strokeStyle = "#3a8a5a"; g.beginPath(); g.moveTo(-192, y0 - 6); g.lineTo(-178, y0 + 10 * a); g.lineTo(-178 + 40 * a, y0 - 34 * a); g.stroke(); }
      else { g.strokeStyle = "#C9372C"; g.beginPath(); g.moveTo(-190, y0 - 22); g.lineTo(-190 + 32 * a, y0 - 22 + 32 * a); g.moveTo(-158, y0 - 22); g.lineTo(-158 - 32 * a, y0 - 22 + 32 * a); g.stroke(); }
    }
  });
  g.restore();
}

// ---------------------------------------------------------------- la balanza: las preocupaciones pesan más que las alegrías
export function balanza(g, t, x, y, s, inclina = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "#c8963e"; g.fillRect(-12, -40, 24, 440); g.beginPath(); g.ellipse(0, 400, 160, 30, 0, 0, Math.PI * 2); g.fill();
  g.save(); g.rotate(inclina * 0.35);
  g.fillStyle = "#e8b84a"; g.fillRect(-340, -50, 680, 20); g.beginPath(); g.arc(0, -40, 26, 0, Math.PI * 2); g.fill();
  for (const sd of [-1, 1]) {
    g.save(); g.translate(sd * 320, -40); g.rotate(-inclina * 0.35);
    g.strokeStyle = "#c8963e"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(-120, 220); g.moveTo(0, 0); g.lineTo(120, 220); g.stroke();
    g.fillStyle = "#c8963e"; g.beginPath(); g.ellipse(0, 225, 140, 26, 0, 0, Math.PI); g.fill();
    if (sd < 0) { for (let i = 0; i < 5; i++) { const cx = -70 + (i % 3) * 60 + (i > 2 ? 30 : 0), cy = 200 - (i > 2 ? 50 : 0); const cg = g.createRadialGradient(cx - 10, cy - 10, 4, cx, cy, 40); cg.addColorStop(0, "#5a5462"); cg.addColorStop(1, "#24202a"); g.fillStyle = cg; g.beginPath(); g.arc(cx, cy, 36, 0, Math.PI * 2); g.fill(); } }
    else { for (let i = 0; i < 2; i++) corazonLuz(g, -30 + i * 60, 196, 28); }
    g.restore();
  }
  g.restore();
  g.restore();
}

// ---------------------------------------------------------------- la bandera blanca de rendirse
export function banderaBlanca(g, t, x, y, s, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= al;
  g.strokeStyle = "#6a4428"; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 60); g.lineTo(0, -160); g.stroke();
  g.fillStyle = "#f2f0ea"; g.beginPath(); g.moveTo(0, -160); for (let j = 0; j <= 8; j++) g.lineTo(j * 14, -150 + Math.sin(t * 5 + j * 0.7) * 6); for (let j = 8; j >= 0; j--) g.lineTo(j * 14, -80 + Math.sin(t * 5 + j * 0.7) * 6); g.closePath(); g.fill();
  g.restore();
}

// ---------------------------------------------------------------- la semana: L M M J V, cada día con su tormenta que se vuelve una marca
export function semana(g, t, cx, cy, u) {
  const dias = ["L", "M", "M", "J", "V"];
  dias.forEach((d, i) => {
    const x = cx + (i - 2) * 190, y = cy, a = su(tr(u, i * 0.16, i * 0.16 + 0.3));
    g.fillStyle = i === 4 ? "#F2A65A" : "#efe6d6"; k.redondo(g, x - 80, y - 110, 160, 220, 18); g.fill();
    g.fillStyle = "#3a2a20"; g.font = "800 70px Figtree"; g.textAlign = "center"; g.fillText(d, x, y - 30);
    // la nube oscura del día, que se va, y la marca verde
    g.save(); g.globalAlpha = 1 - a; g.fillStyle = "#4a4452"; g.beginPath(); g.arc(x - 18, y + 40, 26, 0, Math.PI * 2); g.arc(x + 16, y + 44, 22, 0, Math.PI * 2); g.fill(); g.restore();
    if (a > 0) { g.strokeStyle = "#3a8a5a"; g.lineWidth = 14; g.lineCap = "round"; g.beginPath(); g.moveTo(x - 30, y + 44); g.lineTo(x - 8, y + 44 + 22 * a); g.lineTo(x - 8 + 44 * a, y + 44 - 30 * a); g.stroke(); }
  });
}

// ---------------------------------------------------------------- la pila que se recarga
export function bateria(g, t, x, y, s, carga) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.strokeStyle = "#efe6d6"; g.lineWidth = 10; k.redondo(g, -60, -110, 120, 220, 18); g.stroke(); g.fillStyle = "#efe6d6"; g.fillRect(-24, -132, 48, 20);
  const h = 196 * carga, col = carga < 0.3 ? "#C9372C" : carga < 0.7 ? "#F2A65A" : "#4ab06a";
  g.fillStyle = col; k.redondo(g, -48, 98 - h, 96, h, 10); g.fill();
  g.restore();
  k.brillo(g, x, y, 200 * s, carga > 0.7 ? "120,230,150" : "255,200,140", 0.4);
}
