import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Que nunca les falte el pan en su mesa,» Barrido al comedor de su tierra: su familia comparte el pan.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido";
const T0 = f(7).inicio, Tpan = f(7).t("pan"), Tfin = f(7).t("la");
export function dibuja(g, t) {
  p.fondo(g, "comedor-noche", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  Q(g, t, p.MAMA, 300, 1700, 0.95, { postura: "sentada", silla: false, cara: "feliz", pose: { izq: [-80, 220], der: [80, 220] }, giro: 0.3, semilla: 4 });
  Q(g, t, p.ESPOSA, 560, 1700, 0.98, { postura: "sentada", silla: false, cara: "sonrie", pose: "sostiene", semilla: 5 });
  Q(g, t, p.HIJA, 800, 1720, 0.82, { postura: "sentada", silla: false, cara: "ríe", pose: "come", giro: -0.3, semilla: 6 });
  g.fillStyle = "#6a3e22"; g.fillRect(-100, 1560, 1280, 36); g.fillStyle = "#3a2214"; g.fillRect(-100, 1596, 1280, 500);
  const pa = su(tr(t, Tpan - 0.3, Tpan + 0.3)); g.save(); g.globalAlpha = pa; g.fillStyle = "#c88a40"; g.beginPath(); g.ellipse(560, 1540, 120, 36, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = "#e0a858"; g.beginPath(); g.ellipse(550, 1528, 90, 20, -0.1, 0, Math.PI * 2); g.fill(); g.restore();
  k.brillo(g, 560, 1530, 260, "255,214,150", 0.5 * pa);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
