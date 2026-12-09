import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «con nuestros padres es uno de los» Barrido a la sala: él sentado en el sofá entre su papá y su mamá, ríen juntos.
export const desde = (vv) => vv.frase(2).t("con");
export const entrada = "barrido";
const T0 = f(2).t("con"), Tfin = f(2).t("regalos");
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const ri = Math.sin(t * 7) * 0.5 + 0.5;
  Q(g, t, p.PAPA, 230, 1840, 0.92, { postura: "sentada", cara: "ríe", pose: "manos al pecho", giro: 0.4, habla: ri, semilla: 4 });
  Q(g, t, p.MAMI, 850, 1840, 0.9, { postura: "sentada", cara: "ríe", pose: "manos al pecho", giro: -0.4, semilla: 5 });
  p.el(g, t, 540, 1850, 0.98, { postura: "sentada", cara: "ríe", pose: "brazos abiertos", giro: 0, semilla: 2 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
