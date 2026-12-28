// Las piezas de «¿Cuántas veces más dirás "estoy bien"?». Él (chaqueta roja). Sitios nuevos: la máscara que sonríe, la
// capilla con su vitral, el chat de la familia, el árbol sin frutos, las cadenas del miedo.
import * as k from "#kit";
import * as ca from "./cansado.js";
import * as co from "./corazon.js";
import * as fa from "./familia.js";
const { suave: su, tramo: tr, mez: mz } = k;
export const { EL, el, elCara, figuraLuz, conCam, amanecer, lluvia, oscuro, corazonLuz, reloj, camaNoche, muro, recuerdos, ruinas, logros, facturas, bateria, SOMBRA, preguntas } = ca;
export { espejo } from "./sigues.js";
export const { ESPOSO, HIJA, MAMA, quien, corazonesSuben } = fa;
export const mascara = co.mascara, corazon = co.corazon;

// ---------------------------------------------------------------- la máscara sonriente que se agrieta
export function mascaraRota(g, t, x, y, s, grieta = 0, al = 1) {
  if (al <= 0.003) return;
  const sep = su(grieta) * 0.6;
  for (const sd of [-1, 1]) {
    g.save(); g.beginPath(); g.rect(sd < 0 ? x - 400 * s : x, y - 400 * s, 400 * s, 800 * s); g.clip();
    g.translate(sd * sep * 40 * s, sep * sep * 120 * s); g.globalAlpha *= al * (1 - su(tr(grieta, 0.7, 1)));
    mascara(g, x, y, s * 1.0, sd * sep * 0.15, 1);
    g.restore();
  }
  if (grieta > 0 && grieta < 0.7) { g.save(); g.strokeStyle = "#2a1a12"; g.lineWidth = 5 * s; g.beginPath(); g.moveTo(x, y - 82 * s); g.lineTo(x - 8 * s, y - 30 * s); g.lineTo(x + 8 * s, y + 10 * s); g.lineTo(x - 4 * s, y + 82 * s); g.stroke(); g.restore(); }
}

// ---------------------------------------------------------------- la capilla: el vitral de colores, la luz que entra, los bancos
export function capilla(g, t, luz = 1) {
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#1a1420"); bg.addColorStop(1, "#0a0608"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  // el vitral en arco
  const X = 540, Y = 560, W = 300, H = 520;
  g.save(); g.beginPath(); g.moveTo(X - W / 2, Y + H / 2); g.lineTo(X - W / 2, Y - H / 2 + W / 2); g.arc(X, Y - H / 2 + W / 2, W / 2, Math.PI, 0); g.lineTo(X + W / 2, Y + H / 2); g.closePath(); g.clip();
  const cols = ["#c84a4a", "#4a7ac8", "#e8c04a", "#4aa86a", "#8a5ac8"];
  for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) { g.fillStyle = cols[(i + j * 2) % cols.length]; g.globalAlpha = 0.55 + 0.45 * luz; g.fillRect(X - W / 2 + i * W / 4, Y - H / 2 + j * H / 8, W / 4, H / 8); }
  g.globalAlpha = 1; g.strokeStyle = "#1a1418"; g.lineWidth = 8; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(X - W / 2 + i * W / 4, Y - H / 2); g.lineTo(X - W / 2 + i * W / 4, Y + H / 2); g.stroke(); } for (let j = 1; j < 8; j++) { g.beginPath(); g.moveTo(X - W / 2, Y - H / 2 + j * H / 8); g.lineTo(X + W / 2, Y - H / 2 + j * H / 8); g.stroke(); }
  // la cruz en el centro del vitral
  g.fillStyle = `rgba(255,240,210,${0.6 + 0.4 * luz})`; g.fillRect(X - 14, Y - 160, 28, 260); g.fillRect(X - 80, Y - 90, 160, 28);
  g.restore();
  g.strokeStyle = "#3a2a30"; g.lineWidth = 18; g.beginPath(); g.moveTo(X - W / 2, Y + H / 2); g.lineTo(X - W / 2, Y - H / 2 + W / 2); g.arc(X, Y - H / 2 + W / 2, W / 2, Math.PI, 0); g.lineTo(X + W / 2, Y + H / 2); g.closePath(); g.stroke();
  // el haz de luz que baja hasta el suelo
  g.save(); g.globalCompositeOperation = "lighter";
  const hg = g.createLinearGradient(0, Y, 0, 1800); hg.addColorStop(0, `rgba(255,226,170,${0.35 * luz})`); hg.addColorStop(1, "rgba(255,226,170,0)");
  g.fillStyle = hg; g.beginPath(); g.moveTo(X - W / 2, Y); g.lineTo(X + W / 2, Y); g.lineTo(X + 320, 1800); g.lineTo(X - 320, 1800); g.closePath(); g.fill(); g.restore();
  k.brillo(g, X, Y, 500, "255,226,170", 0.4 * luz);
  // el suelo y los bancos a los lados
  g.fillStyle = "#140e10"; g.fillRect(0, 1720, 1080, 200);
  g.fillStyle = "#3a2418"; for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { const bx = 540 + sd * (330 + i * 70), by = 1460 + i * 120; g.fillRect(bx - 110, by, 220, 40); g.fillRect(bx - 110, by - 120, 30, 160); }
}

// ---------------------------------------------------------------- el chat de la familia: «¿Cómo estás?» — «Bien 👍»
export function chat(g, t, x, y, s, u = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const W = 480, H = 900;
  g.fillStyle = "#0c0c10"; k.redondo(g, -W / 2 - 18, -H / 2 - 18, W + 36, H + 36, 60); g.fill();
  g.save(); k.redondo(g, -W / 2, -H / 2, W, H, 46); g.clip();
  g.fillStyle = "#e8e0d4"; g.fillRect(-W / 2, -H / 2, W, H);
  g.fillStyle = "#2F6F6A"; g.fillRect(-W / 2, -H / 2, W, 120); g.fillStyle = "#fff"; g.font = "800 40px Figtree"; g.textAlign = "left"; g.fillText("Familia ❤".replace("❤", ""), -W / 2 + 40, -H / 2 + 78);
  const burbuja = (txt, mia, by, a) => { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = "600 36px Figtree"; const w = g.measureText(txt).width + 50; const bx = mia ? W / 2 - 30 - w : -W / 2 + 30; g.fillStyle = mia ? "#c8e8c0" : "#fff"; k.redondo(g, bx, by, w, 70, 24); g.fill(); g.fillStyle = "#2a1a12"; g.fillText(txt, bx + 25, by + 47); g.restore(); };
  burbuja("Mamá: ¿Cómo estás, hijo?", false, -260, su(tr(u, 0, 0.2)));
  burbuja("¿Todo bien?", false, -170, su(tr(u, 0.15, 0.35)));
  // lo que escribe
  const texto = "Bien, todo bien", n = Math.round(texto.length * su(tr(u, 0.4, 0.75)));
  if (u < 0.8) { g.fillStyle = "#fff"; k.redondo(g, -W / 2 + 20, 340, W - 40, 80, 40); g.fill(); g.fillStyle = "#2a1a12"; g.font = "600 36px Figtree"; g.fillText(texto.slice(0, n) + (Math.floor(t * 3) % 2 ? "|" : ""), -W / 2 + 50, 392); }
  burbuja("Bien, todo bien", true, -60, su(tr(u, 0.8, 0.95)));
  if (u > 0.8) { g.fillStyle = "#e0a040"; g.beginPath(); g.arc(W / 2 - 60, 40, 26 * su(tr(u, 0.85, 1)), 0, Math.PI * 2); g.fill(); }
  g.restore(); g.restore();
  k.brillo(g, x, y, 360 * s, "200,220,255", 0.3);
}

// ---------------------------------------------------------------- el árbol que riega y no da frutos
export function arbol(g, t, x, suelo, s, frutos = 0, seco = 1) {
  g.save(); g.translate(x, suelo); g.scale(s, s);
  g.strokeStyle = "#4a2e1e"; g.lineCap = "round";
  const rama = (len, ang, w, d) => { if (d === 0) return; g.lineWidth = w; g.save(); g.rotate(ang); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -len); g.stroke(); g.translate(0, -len);
    if (d === 1) { g.fillStyle = k.mezColor("#6a6a4a", "#5a9a4a", 1 - seco); g.beginPath(); g.arc(0, 0, 40, 0, Math.PI * 2); g.fill(); if (frutos > 0) { g.fillStyle = "#e04a3a"; g.beginPath(); g.arc(14, 10, 14 * frutos, 0, Math.PI * 2); g.fill(); } }
    rama(len * 0.72, -0.45 + Math.sin(t + d) * 0.02, w * 0.7, d - 1); rama(len * 0.72, 0.45, w * 0.7, d - 1); g.restore(); };
  rama(260, 0, 40, 5);
  g.restore();
}

// ---------------------------------------------------------------- las cadenas del miedo que se rompen
export function cadenas(g, t, cx, cy, r, rompe = 0) {
  const n = 14;
  for (const ang of [0.25, -0.25]) {
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1), x = cx - r + u * 2 * r, y = cy + Math.tan(ang) * (x - cx) + Math.sin(u * Math.PI) * 30;
      const sep = su(rompe) * (u < 0.5 ? -1 : 1) * 160 * Math.abs(u - 0.5) * 2, cae = su(rompe) ** 2 * 400;
      g.save(); g.translate(x + sep, y + cae * Math.abs(u - 0.5)); g.rotate(ang + (i % 2) * Math.PI / 2 + rompe * (u - 0.5) * 2);
      g.strokeStyle = "#5a5a64"; g.lineWidth = 10; g.beginPath(); g.ellipse(0, 0, 26, 14, 0, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = "rgba(200,200,220,0.4)"; g.lineWidth = 3; g.beginPath(); g.ellipse(-2, -3, 22, 10, 0, Math.PI, Math.PI * 1.8); g.stroke();
      g.restore();
    }
  }
  if (rompe > 0 && rompe < 1) k.brillo(g, cx, cy, 400, "255,226,170", Math.sin(Math.PI * rompe));
}

// ---------------------------------------------------------------- la escalera donde se sienta (y se agarra del barandal)
export function escalera(g, t) {
  oscuro(g, "#2a2028", "#08060a");
  for (let i = 0; i < 7; i++) { const y = 1100 + i * 110; g.fillStyle = i % 2 ? "#3a2a24" : "#4a342a"; g.fillRect(0, y, 1080, 110); g.fillStyle = "rgba(0,0,0,0.3)"; g.fillRect(0, y, 1080, 12); }
  g.fillStyle = "#5a3a24"; g.fillRect(900, 700, 20, 1220); g.fillRect(860, 690, 200, 22);
  for (let i = 0; i < 6; i++) g.fillRect(940 + (i % 2) * 40, 720, 10, 1200);
}
