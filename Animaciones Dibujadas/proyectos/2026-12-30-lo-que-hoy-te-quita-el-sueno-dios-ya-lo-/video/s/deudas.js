// Las piezas de «Oración por las deudas». Él (chaqueta roja), su esposa (verde) y su hija.
import * as k from "#kit";
import * as cc from "./caracter.js";
import * as eb from "./estoybien.js";
import * as si from "./sigues.js";
import * as tr_ from "./traicion.js";
import * as mi from "./miedo.js";
import * as fa from "./familia.js";
const { suave: su, tramo: tr, mez: mz } = k;
export const { EL, el, elCara, figuraLuz, conCam, amanecer, lluvia, oscuro, corazonLuz, camaNoche, corazonesSuben, HIJA, ESPOSA, abrazoLado, capilla } = cc;
export const { reloj, facturas, preguntas } = eb;
export const { deseos, recuerdos } = si;
export const { gema } = tr_;
export const { pensamientos, nubeOscura } = mi;
export { celularPeq } from "./familia.js";

// ---------------------------------------------------------------- una factura grande con el sello «VENCIDO»
export function facturaVencida(g, t, x, y, s, sello = 0, tiembla = 0) {
  g.save(); g.translate(x + Math.sin(t * 40) * 4 * tiembla, y); g.rotate(-0.06); g.scale(s, s);
  g.fillStyle = "rgba(0,0,0,0.35)"; g.fillRect(-170, -210, 360, 440);
  g.fillStyle = "#f6efe2"; g.fillRect(-180, -220, 360, 440);
  g.fillStyle = "#3a2a20"; g.font = "800 40px Figtree"; g.textAlign = "left"; g.fillText("FACTURA", -140, -150);
  g.fillStyle = "rgba(90,70,50,0.45)"; for (let i = 0; i < 6; i++) g.fillRect(-140, -100 + i * 40, 240 - (i % 3) * 50, 12);
  g.fillStyle = "#3a2a20"; g.font = "800 46px Figtree"; g.textAlign = "right"; g.fillText("$ 4.850", 150, 170);
  if (sello > 0) { const e = su(sello); g.save(); g.translate(10, 30); g.rotate(-0.35); g.scale(1.6 - 0.6 * e, 1.6 - 0.6 * e); g.globalAlpha = e; g.strokeStyle = "#d02a24"; g.lineWidth = 10; g.strokeRect(-150, -50, 300, 100); g.fillStyle = "#d02a24"; g.font = "800 62px Figtree"; g.textAlign = "center"; g.fillText("VENCIDO", 0, 22); g.restore(); }
  g.restore();
}

// ---------------------------------------------------------------- la calculadora y el cuaderno de cuentas
export function calculadora(g, t, x, y, s, teclea = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "#2a2a34"; k.redondo(g, -110, -160, 220, 320, 20); g.fill();
  g.fillStyle = "#9ab89a"; g.fillRect(-90, -140, 180, 70);
  g.fillStyle = "#1a2a1a"; g.font = "700 46px Figtree"; g.textAlign = "right"; g.fillText(String(1000 + Math.floor(t * 37 * teclea) % 9000), 80, -88);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const on = teclea > 0 && (Math.floor(t * 8) % 16) === j * 4 + i; g.fillStyle = on ? "#F2A65A" : "#4a4a58"; k.redondo(g, -90 + i * 46, -50 + j * 50, 38, 40, 8); g.fill(); }
  g.restore();
}

// ---------------------------------------------------------------- los frascos donde reparte sus monedas
export function frascos(g, t, x, y, s, u = 1, etiquetas = ["CASA", "COMIDA", "AHORRO"]) {
  g.save(); g.translate(x, y); g.scale(s, s);
  etiquetas.forEach((et, i) => {
    const fx = (i - 1) * 230, llen = su(tr(u, i * 0.25, i * 0.25 + 0.4));
    g.fillStyle = "rgba(200,230,255,0.18)"; g.strokeStyle = "rgba(220,240,255,0.7)"; g.lineWidth = 6; k.redondo(g, fx - 90, -170, 180, 260, 26); g.fill(); g.stroke();
    g.fillStyle = "#7a5a34"; g.fillRect(fx - 70, -200, 140, 34);
    // las monedas dentro
    const n = Math.floor(llen * 9); for (let j = 0; j < n; j++) { g.fillStyle = j % 2 ? "#e8b84a" : "#c8962c"; g.beginPath(); g.ellipse(fx - 50 + (j % 3) * 50, 60 - Math.floor(j / 3) * 34, 26, 12, 0, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = "#efe6d6"; g.fillRect(fx - 80, -90, 160, 46); g.fillStyle = "#3a2a20"; g.font = "800 30px Figtree"; g.textAlign = "center"; g.fillText(et, fx, -56);
  });
  g.restore();
}

// una moneda que vuela de (x0, y0) a (x1, y1)
export function moneda(g, x0, y0, x1, y1, u) {
  if (u <= 0 || u >= 1) return;
  const x = mz(x0, x1, u), y = mz(y0, y1, u) - Math.sin(Math.PI * u) * 160;
  g.fillStyle = "#e8b84a"; g.beginPath(); g.ellipse(x, y, 24, 24 * Math.abs(Math.cos(u * 12)), 0, 0, Math.PI * 2); g.fill();
  k.brillo(g, x, y, 60, "255,214,150", 0.5);
}

// ---------------------------------------------------------------- la pila de facturas que crece (grande… pero la luz es mayor)
export function pilaFacturas(g, t, x, suelo, alto) {
  const n = Math.floor(alto / 22), az = k.azar(91);
  for (let i = 0; i < n; i++) { g.save(); g.translate(x + (az() - 0.5) * 30, suelo - i * 22); g.rotate((az() - 0.5) * 0.15); g.fillStyle = i % 2 ? "#efe6d6" : "#e2d8c6"; g.fillRect(-150, -20, 300, 22); g.fillStyle = "rgba(208,42,36,0.6)"; g.fillRect(90, -16, 40, 12); g.restore(); }
}

// ---------------------------------------------------------------- la mesa del comedor con la familia sentada
export function mesaFamilia(g, t, cx, { caraEl = "sonrie", caraEsp = "sonrie", caraHija = "ríe", comida = 1, luz = 0 } = {}) {
  k.figura(g, cx - 330, 1700, { ...ESPOSA, postura: "sentada", silla: false, cara: caraEsp, habla: 0.3, pose: { izq: [-80, 220], der: [80, 220] }, giro: 0.35, t, esc: 1.0, luz, semilla: 3 });
  k.figura(g, cx + 330, 1720, { ...HIJA, postura: "sentada", silla: false, cara: caraHija, pose: "brazos abiertos", giro: -0.35, t, esc: 0.95, luz, semilla: 4 });
  const s = k.figura(g, cx, 1700, { ...EL, postura: "sentada", silla: false, cara: caraEl, pose: { izq: [-80, 220], der: [80, 220] }, t, esc: 1.05, luz, semilla: 2 });
  g.fillStyle = "#6a3e22"; g.fillRect(-100, 1560, 1280, 36); g.fillStyle = "#3a2214"; g.fillRect(-100, 1596, 1280, 500);
  for (const px of [cx - 330, cx, cx + 330]) { g.fillStyle = "#f2ece2"; g.beginPath(); g.ellipse(px, 1560, 80, 16, 0, 0, Math.PI * 2); g.fill(); }
  if (comida > 0) { g.save(); g.globalAlpha = comida; g.fillStyle = "#c88a40"; g.beginPath(); g.ellipse(cx - 170, 1545, 90, 30, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = "#e0a858"; g.beginPath(); g.ellipse(cx - 175, 1535, 60, 16, -0.1, 0, Math.PI * 2); g.fill(); g.fillStyle = "#8a3a2a"; g.beginPath(); g.ellipse(cx + 170, 1545, 70, 24, 0, 0, Math.PI * 2); g.fill(); g.restore(); }
  return s;
}
