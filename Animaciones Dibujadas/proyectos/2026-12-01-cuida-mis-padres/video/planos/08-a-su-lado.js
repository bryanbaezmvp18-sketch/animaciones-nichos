import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const PA = p.PAPA, MA = p.MAMI;
// «…cuánto quisiera sentarme nuevamente a su lado» Barrido a un recuerdo cálido (en sepia): sentado en el sofá entre sus
// padres, ríen juntos.
export const desde = (vv) => vv.frase(4).t("quisiera") - 0.3;
export const entrada = "barrido";
const T0 = f(4).t("quisiera") - 0.3, Tfin = f(4).t("y");
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.12, z1: 1.2, y0: 1150, y1: 1150 });
  Q(g, t, PA, 300, 1800, 0.95, { postura: "sentada", silla: false, cara: "ríe", habla: 0.4, pose: { izq: [-80, 220], der: [170, 120] }, giro: 0.35, semilla: 4 });
  Q(g, t, MA, 790, 1800, 0.92, { postura: "sentada", silla: false, cara: "ríe", pose: { izq: [-170, 120], der: [80, 220] }, giro: -0.35, semilla: 5 });
  p.el(g, t, 545, 1800, 0.98, { postura: "sentada", silla: false, cara: "ríe", pose: "manos al pecho", semilla: 8 });
  g.save(); g.globalCompositeOperation = "color"; g.fillStyle = "rgba(170,120,60,0.4)"; g.fillRect(0, 0, 1080, 1920); g.restore();
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.6 });
}
