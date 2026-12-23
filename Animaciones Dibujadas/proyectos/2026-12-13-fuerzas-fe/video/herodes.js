// Las piezas de «Los sabios, la estrella y el rey Herodes» (parte 2 de la Navidad). Los tres sabios de Oriente, sus
// camellos, el palacio oscuro de Herodes y su sombra, los regalos, el sueño y la huida.
import * as k from "#kit";
import * as nv from "./navidad.js";
const { suave: su, tramo: tr, mez: mz } = k;
export * from "./navidad.js";

const rey = (manto, ch, ch2, cl, tono) => ({ tipo: "rey", tono, manto, ropa: { chaqueta: ch, chaqueta2: ch2, claro: cl } });
export const SABIOS = [rey("#3a5aa8", "#d8b040", "#a8862a", "#f0d070", "claro"), rey("#2a8a5a", "#b0402a", "#80301e", "#d8705a", "moreno"), rey("#8a3aa8", "#e8e0d0", "#b8b0a0", "#ffffff", "oscuro")];
export const HERODES = { tipo: "rey", tono: "claro", barba: true, manto: "#5a0a1a", ropa: { chaqueta: "#3a1020", chaqueta2: "#240812", claro: "#6a2030" } };

// ---------------------------------------------------------------- la sala del trono de Herodes (oscura, con cortinas rojas y antorchas)
export function salaTrono(g, t, { rojo = 0, antorchas = 1 } = {}) {
  nv.oscuro(g, "#2a1824", "#08040a");
  g.fillStyle = "#1a0e16"; g.fillRect(0, 1500, 1080, 420);
  for (const x of [120, 960]) { g.fillStyle = "#3a2430"; g.fillRect(x - 60, 200, 120, 1300); g.fillStyle = "#4a3040"; g.fillRect(x - 80, 180, 160, 40); g.fillRect(x - 80, 1460, 160, 40); }
  g.fillStyle = "#6a0e1e"; for (const [x0, x1] of [[200, 420], [660, 880]]) { g.beginPath(); g.moveTo(x0, 150); g.lineTo(x1, 150); g.quadraticCurveTo((x0 + x1) / 2 + Math.sin(t) * 10, 800, x0 < 540 ? x0 : x1, 1500); g.closePath(); g.fill(); }
  for (const x of [300, 780]) { if (antorchas <= 0) continue; g.fillStyle = "#3a2418"; g.fillRect(x - 10, 700, 20, 120); const fl = 1 + 0.15 * Math.sin(t * 12 + x); g.fillStyle = "#f6a030"; g.beginPath(); g.ellipse(x, 680, 22, 44 * fl, 0, 0, Math.PI * 2); g.fill(); k.luzCalida(g, x, 680, 400, 0.7 * antorchas); }
  if (rojo > 0) { g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = `rgba(255,60,60,${0.45 * rojo})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
}

// ---------------------------------------------------------------- el trono
export function trono(g, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "#8a6a1a"; k.redondo(g, -200, -620, 400, 620, 40); g.fill();
  g.fillStyle = "#6a0e1e"; k.redondo(g, -150, -560, 300, 420, 30); g.fill();
  g.fillStyle = "#c8a040"; g.beginPath(); g.arc(0, -620, 60, Math.PI, 0); g.fill();
  g.restore();
}

// ---------------------------------------------------------------- la sombra enorme del rey en la pared (con corona)
export function sombraRey(g, t, x, y, s, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= al; g.fillStyle = "rgba(6,2,6,0.75)";
  g.beginPath(); g.ellipse(0, -520, 110, 130, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.moveTo(-120, -660); g.lineTo(-120, -760); g.lineTo(-60, -700); g.lineTo(0, -800); g.lineTo(60, -700); g.lineTo(120, -760); g.lineTo(120, -660); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(-300, 0); g.quadraticCurveTo(-320, -380, -100, -420); g.lineTo(100, -420); g.quadraticCurveTo(320, -380, 300, 0); g.closePath(); g.fill();
  // brazo con garra
  g.beginPath(); g.moveTo(240, -350); g.quadraticCurveTo(420 + Math.sin(t * 2) * 20, -450, 480, -300); g.lineTo(440, -280); g.quadraticCurveTo(380, -380, 220, -280); g.fill();
  g.restore();
}

// ---------------------------------------------------------------- un camello (x, y = las patas en el suelo, mirando a la derecha); paso: fase
export function camello(g, t, x, y, s, paso = 0, col = "#a8784a") {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.strokeStyle = col; g.lineWidth = 22; g.lineCap = "round";
  for (const [px, f] of [[-110, 0], [-70, Math.PI], [80, Math.PI], [120, 0]]) { const a = Math.sin(paso + f) * 0.35; g.beginPath(); g.moveTo(px, -250); g.lineTo(px + Math.sin(a) * 120, -10); g.stroke(); }
  g.fillStyle = col; g.beginPath(); g.ellipse(0, -290, 180, 85, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.ellipse(-30, -360, 80, 70, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.moveTo(150, -310); g.quadraticCurveTo(230, -360, 230, -470); g.lineTo(270, -480); g.quadraticCurveTo(275, -340, 180, -270); g.closePath(); g.fill();
  g.beginPath(); g.ellipse(270, -490, 55, 32, 0.2, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#c83a3a"; g.fillRect(-90, -400, 150, 30); g.fillStyle = "#e8b84a"; g.fillRect(-90, -372, 150, 10);
  g.fillStyle = "#2a1a10"; g.beginPath(); g.arc(285, -500, 6, 0, Math.PI * 2); g.fill();
  g.restore();
  return [x - 20 * s, y - 395 * s];
}

// ---------------------------------------------------------------- un sabio montado en su camello
export function sabioEnCamello(g, t, i, x, y, s, paso) {
  const [sx, sy] = camello(g, t, x, y, s, paso, ["#6a3e22", "#7e4a28", "#5a341c"][i]);
  k.figura(g, sx, sy + 95 * s, { ...SABIOS[i], postura: "sentada", silla: false, cara: "paz", pose: "manos al pecho", giro: 0.4, t, esc: s * 0.5 });
}

// ---------------------------------------------------------------- un pergamino que se desenrolla (u) con la estrella y una corona dibujadas
export function pergamino(g, t, x, y, s, u, corona = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const w = 760 * su(u);
  g.fillStyle = "#e8d4a0"; g.fillRect(-w / 2, -380, w, 760);
  g.strokeStyle = "rgba(120,80,40,0.35)"; g.lineWidth = 4; for (let i = 0; i < 9; i++) { const yy = -300 + i * 70; if (w > 200) { g.beginPath(); g.moveTo(-w / 2 + 60, yy); g.lineTo(w / 2 - 60, yy + 4); g.stroke(); } }
  for (const sx of [-1, 1]) { g.fillStyle = "#a87a3a"; g.beginPath(); g.ellipse(sx * w / 2, 0, 40, 400, 0, 0, Math.PI * 2); g.fill(); }
  g.restore();
  if (u > 0.6) nv.estrellaBelen(g, t, x, y - 160 * s, 40 * s, su(tr(u, 0.6, 1)));
  if (corona > 0) nv.corona(g, x, y + 160 * s, 0.9 * s, 0, corona);
}

// ---------------------------------------------------------------- un mapa: la ruta de Belén a Jerusalén… y la otra (desvía 0..1)
export function mapa(g, t, u, desvia = 0) {
  g.fillStyle = "#d8c08a"; g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = "rgba(120,80,40,0.12)"; const az = k.azar(5); for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(az() * 1080, az() * 1920, 30 + az() * 120, 0, Math.PI * 2); g.fill(); }
  const B = [540, 1450], J = [380, 800], O = [900, 500];
  const lugar = (P, nombre) => { g.fillStyle = "#6a3a1a"; g.beginPath(); g.arc(P[0], P[1], 18, 0, Math.PI * 2); g.fill(); g.font = "800 46px Figtree"; g.textAlign = "center"; g.fillText(nombre, P[0], P[1] + 70); };
  lugar(B, "Belén"); lugar(J, "Jerusalén"); lugar(O, "Oriente");
  // la ruta hacia Jerusalén (tachada al desviar)
  g.setLineDash([18, 16]); g.lineWidth = 8;
  g.strokeStyle = `rgba(160,40,40,${0.9})`; g.beginPath(); g.moveTo(B[0], B[1]); g.lineTo(mz(B[0], J[0], su(tr(u, 0, 0.4))), mz(B[1], J[1], su(tr(u, 0, 0.4)))); g.stroke();
  g.strokeStyle = "#2a6a3a"; const r = su(tr(desvia, 0, 1)); g.beginPath(); g.moveTo(B[0], B[1]); g.quadraticCurveTo(1000, 1300, mz(B[0], O[0], r), mz(B[1], O[1], r)); g.stroke();
  g.setLineDash([]);
  if (desvia > 0.1) { const a = su(tr(desvia, 0, 0.4)); g.strokeStyle = `rgba(200,30,30,${a})`; g.lineWidth = 16; g.lineCap = "round"; const M = [(B[0] + J[0]) / 2, (B[1] + J[1]) / 2]; g.beginPath(); g.moveTo(M[0] - 60, M[1] - 60); g.lineTo(M[0] + 60, M[1] + 60); g.moveTo(M[0] + 60, M[1] - 60); g.lineTo(M[0] - 60, M[1] + 60); g.stroke(); }
}

// ---------------------------------------------------------------- los regalos: cofre de oro, incensario con humo, frasco de mirra
export function cofre(g, t, x, y, s, abre = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  if (abre > 0) k.brillo(g, 0, -100, 300, "255,214,120", abre);
  g.fillStyle = "#6a3a1a"; g.fillRect(-120, -100, 240, 100); g.fillStyle = "#e8b84a"; g.fillRect(-120, -60, 240, 14); g.fillRect(-14, -100, 28, 100);
  g.save(); g.translate(-120, -100); g.rotate(-1.1 * abre); g.fillStyle = "#7a4a22"; k.redondo(g, 0, -60, 240, 60, 30); g.fill(); g.restore();
  if (abre > 0.2) { g.fillStyle = "#ffd860"; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(-80 + i * 32, -105 - (i % 2) * 10, 18, 0, Math.PI * 2); g.fill(); } }
  g.restore();
}
export function incensario(g, t, x, y, s, humo = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "#c8a040"; g.beginPath(); g.moveTo(-70, -120); g.quadraticCurveTo(-90, 0, 0, 0); g.quadraticCurveTo(90, 0, 70, -120); g.closePath(); g.fill();
  g.fillStyle = "#a88030"; g.fillRect(-40, 0, 80, 20); g.beginPath(); g.arc(0, -120, 70, Math.PI, 0); g.fill();
  g.restore();
  if (humo > 0) for (let i = 0; i < 5; i++) { const v = (t * 0.4 + i / 5) % 1; g.save(); g.globalAlpha = humo * 0.5 * Math.sin(Math.PI * v); g.fillStyle = "#e8e0f0"; g.beginPath(); g.arc(x + Math.sin(t * 2 + i * 2) * 40 * v * s, y - 200 * s - v * 500 * s, (30 + v * 60) * s, 0, Math.PI * 2); g.fill(); g.restore(); }
}
export function frasco(g, t, x, y, s, brilla = 0) {
  if (brilla > 0) k.brillo(g, x, y - 120 * s, 260 * s, "200,160,255", brilla);
  g.save(); g.translate(x, y); g.scale(s, s);
  const fg = g.createLinearGradient(-60, 0, 60, 0); fg.addColorStop(0, "#5a2a6a"); fg.addColorStop(0.5, "#9a5aaa"); fg.addColorStop(1, "#4a1a5a"); g.fillStyle = fg;
  g.beginPath(); g.moveTo(-30, -220); g.lineTo(30, -220); g.lineTo(30, -170); g.quadraticCurveTo(90, -130, 80, -40); g.quadraticCurveTo(70, 0, 0, 0); g.quadraticCurveTo(-70, 0, -80, -40); g.quadraticCurveTo(-90, -130, -30, -170); g.closePath(); g.fill();
  g.fillStyle = "#c8a040"; g.fillRect(-40, -250, 80, 34);
  g.restore();
}

// ---------------------------------------------------------------- ondas de un susurro que viajan de A a B
export function susurro(g, t, [x0, y0], [x1, y1], u) {
  for (let i = 0; i < 4; i++) { const v = su(tr(u, i * 0.12, i * 0.12 + 0.6)); if (v <= 0 || v >= 1) continue; const x = mz(x0, x1, v), y = mz(y0, y1, v) - Math.sin(Math.PI * v) * 120; g.save(); g.strokeStyle = `rgba(255,220,200,${Math.sin(Math.PI * v) * 0.8})`; g.lineWidth = 6; for (let j = 0; j < 3; j++) { g.beginPath(); g.arc(x, y, 20 + j * 22, -0.7, 0.7); g.stroke(); } g.restore(); }
}

// ---------------------------------------------------------------- una tienda de campaña de noche
export function tienda(g, t, x, y, s, luz = 0.5) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "#8a5a3a"; g.beginPath(); g.moveTo(-460, 0); g.lineTo(0, -560); g.lineTo(460, 0); g.closePath(); g.fill();
  g.fillStyle = `rgba(255,190,110,${0.35 + 0.4 * luz})`; g.beginPath(); g.moveTo(-200, 0); g.lineTo(0, -380); g.lineTo(200, 0); g.closePath(); g.fill();
  g.restore();
}
