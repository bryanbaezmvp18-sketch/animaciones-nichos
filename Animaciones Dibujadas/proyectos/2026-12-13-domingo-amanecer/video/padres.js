// Las piezas de «Señor, cuida a mis padres». Él (chaqueta roja) trabaja lejos; sus padres (papá con canas y bastón, mamá
// con moño) viven en su tierra. Fondos ilustrados (k.fondoFoto).
import * as k from "#kit";
import * as la from "./latinos.js";
import * as fa from "./familia.js";
const { suave: su, tramo: tr, mez: mz } = k;
export const { EL, el, elCara, conCam, oscuro, corazonLuz, corazonesSuben, reloj, cupula, figuraLuz, fondo, quien, maleta, dosLugares, llamadaPartida, celularGrande, MAMA } = la;
export const PAPA = { tipo: "abuelo", ropa: { chaqueta: "#5a6a8a", chaqueta2: "#3a4660", claro: "#7a8aaa" } };
export const MAMI = { tipo: "abuela" };

// ---------------------------------------------------------------- la pantalla del envío de dinero
export function envio(g, t, x, y, s, u = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const W = 480, H = 900;
  g.fillStyle = "#0c0c10"; k.redondo(g, -W / 2 - 18, -H / 2 - 18, W + 36, H + 36, 60); g.fill();
  g.save(); k.redondo(g, -W / 2, -H / 2, W, H, 46); g.clip();
  g.fillStyle = "#f2f4f2"; g.fillRect(-W / 2, -H / 2, W, H);
  g.fillStyle = "#2F6F6A"; g.fillRect(-W / 2, -H / 2, W, 140); g.fillStyle = "#fff"; g.font = "800 40px Figtree"; g.textAlign = "center"; g.fillText("Enviar dinero", 0, -H / 2 + 88);
  g.fillStyle = "#3a2a20"; g.font = "600 34px Figtree"; g.fillText("Para: Mamá y Papá", 0, -180);
  g.font = "800 110px Figtree"; g.fillText("$" + Math.round(200 * su(tr(u, 0, 0.5))), 0, -40);
  const ok = su(tr(u, 0.6, 0.9));
  g.fillStyle = k.mezColor("#c8ccd0", "#3a9a5a", ok); k.redondo(g, -170, 80, 340, 100, 50); g.fill();
  g.fillStyle = "#fff"; g.font = "800 40px Figtree"; g.fillText(ok > 0.5 ? "Enviado ✓".replace("✓", "") : "Enviar", 0, 145);
  if (ok > 0.5) { g.strokeStyle = "#fff"; g.lineWidth = 9; g.lineCap = "round"; g.beginPath(); g.moveTo(80, 128); g.lineTo(96, 146); g.lineTo(124, 112); g.stroke(); }
  g.restore(); g.restore();
  k.brillo(g, x, y, 340 * s, "200,230,210", 0.3);
}

// ---------------------------------------------------------------- una foto vieja (polaroid) con un recuerdo con sus padres
// escena: 0 cumpleaños, 1 en los hombros de papá, 2 cocinando con mamá
export function polaroid(g, t, x, y, s, escena, rot = 0, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.globalAlpha *= al;
  g.fillStyle = "rgba(0,0,0,0.35)"; g.fillRect(-150, -170, 310, 360);
  g.fillStyle = "#f6f0e2"; g.fillRect(-160, -180, 320, 360);
  g.save(); g.beginPath(); g.rect(-140, -160, 280, 260); g.clip();
  const bg = g.createLinearGradient(0, -160, 0, 100); bg.addColorStop(0, ["#f2c890", "#9ad0f0", "#f6e0b0"][escena]); bg.addColorStop(1, ["#e0905a", "#7aa84a", "#c89a6a"][escena]); g.fillStyle = bg; g.fillRect(-140, -160, 280, 260);
  const fig = (P, xx, yy, e, o = {}) => k.figura(g, xx, yy, { ...P, t, esc: e, sombra: false, cara: "feliz", ...o });
  if (escena === 0) { fig(PAPA, -80, 100, 0.26, { pose: "manos al pecho" }); fig(MAMI, 80, 100, 0.25, { pose: "manos al pecho" }); fig({ tipo: "nino", ropa: { chaqueta: "#C9372C", chaqueta2: "#7a221b", claro: "#ef6a55" } }, 0, 100, 0.26, { pose: "brazos abiertos", cara: "ríe" }); g.fillStyle = "#f2e6d0"; g.fillRect(-30, 40, 60, 40); g.fillStyle = "#ffd060"; g.fillRect(-4, 20, 8, 20); k.brillo(g, 0, 18, 30, "255,214,150", 0.8); }
  if (escena === 1) { fig(PAPA, 0, 110, 0.3, { pose: "manos al cielo" }); fig({ tipo: "nino", ropa: { chaqueta: "#C9372C", chaqueta2: "#7a221b", claro: "#ef6a55" } }, 0, -30, 0.2, { pose: "brazos abiertos", cara: "ríe", postura: "sentada", silla: false }); }
  if (escena === 2) { fig(MAMI, -50, 110, 0.3, { pose: "sostiene" }); fig({ tipo: "nino", ropa: { chaqueta: "#C9372C", chaqueta2: "#7a221b", claro: "#ef6a55" } }, 70, 110, 0.24, { pose: "come", cara: "ríe" }); }
  g.restore();
  g.save(); g.globalCompositeOperation = "color"; g.fillStyle = "rgba(170,120,60,0.35)"; g.fillRect(-140, -160, 280, 260); g.restore();
  g.restore();
}

// ---------------------------------------------------------------- el trofeo del éxito (que se apaga) y la foto de la familia (que brilla)
export function trofeo(g, x, y, s, brillo = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const col = k.mezColor("#7a7060", "#e8b84a", brillo);
  g.fillStyle = col; g.beginPath(); g.moveTo(-70, -140); g.lineTo(70, -140); g.quadraticCurveTo(70, -20, 0, 0); g.quadraticCurveTo(-70, -20, -70, -140); g.fill();
  g.strokeStyle = col; g.lineWidth = 14; g.beginPath(); g.arc(-70, -100, 30, Math.PI * 0.5, Math.PI * 1.5); g.stroke(); g.beginPath(); g.arc(70, -100, 30, -Math.PI * 0.5, Math.PI * 0.5); g.stroke();
  g.fillStyle = col; g.fillRect(-14, 0, 28, 50); g.fillRect(-60, 50, 120, 30);
  g.fillStyle = "#3a2a20"; g.font = "800 26px Figtree"; g.textAlign = "center"; g.fillText("ÉXITO", 0, 72);
  g.restore();
  if (brillo > 0) k.brillo(g, x, y - 80 * s, 200 * s, "255,214,150", 0.5 * brillo);
}
export function fotoPadres(g, t, x, y, s, brillo = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "#6a4428"; g.fillRect(-110, -140, 220, 200); g.fillStyle = "#f6c890"; g.fillRect(-94, -124, 188, 168);
  k.figura(g, -40, 40, { ...PAPA, cara: "feliz", t, esc: 0.24, sombra: false }); k.figura(g, 40, 40, { ...MAMI, cara: "feliz", t, esc: 0.23, sombra: false });
  g.restore();
  if (brillo > 0) { k.brillo(g, x, y - 40 * s, 300 * s, "255,214,150", brillo); }
}
