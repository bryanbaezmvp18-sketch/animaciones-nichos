import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
const velo = (g, al = 0.7) => { const vg = g.createLinearGradient(0, 0, 0, 640); vg.addColorStop(0, `rgba(16,12,24,${al})`); vg.addColorStop(1, "rgba(16,12,24,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 640); };
// «Porque todavía quiero reír,» Destello: a la mesa con su familia, ríe a carcajadas.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "destello";
const T0 = f(11).inicio, Tfin = f(11).t("sonar");
export function dibuja(g, t) {
  p.fondo(g, "comedor-noche", t, T0, Tfin, { z0: 1.08, z1: 1.14 });
  p.el(g, t, 300, 1700, 0.95, { postura: "sentada", silla: false, cara: "ríe", habla: 0.6, pose: "manos al pecho", giro: 0.3, inclina: 0.06 * Math.sin(t * 8), semilla: 27 });
  Q(g, t, p.HIJA, 540, 1700, 0.85, { postura: "sentada", silla: false, cara: "ríe", pose: "brazos abiertos", semilla: 28 });
  Q(g, t, p.ESPOSA, 780, 1700, 0.92, { postura: "sentada", silla: false, cara: "ríe", pose: "manos al pecho", giro: -0.3, semilla: 29 });
  g.fillStyle = "#6a3e22"; g.fillRect(-100, 1560, 1280, 36); g.fillStyle = "#3a2214"; g.fillRect(-100, 1596, 1280, 500);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
