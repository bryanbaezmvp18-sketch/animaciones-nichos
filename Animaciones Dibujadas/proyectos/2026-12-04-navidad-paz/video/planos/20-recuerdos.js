import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
// «consuela nuestros corazones con los recuerdos de su amor.» Destello al recuerdo: una Navidad de antes, la abuela que
// ya no está ríe con él de niño junto al árbol.
export const desde = (vv) => vv.frase(9).t("consuela");
export const entrada = "destello";
const T0 = f(9).t("consuela"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.12, z1: 1.05 });
  p.arbol(g, t, 820, 1650, 0.85, 1);
  Q(g, t, p.ABUELA2, 380, 1860, 1.05, { cara: "ríe", pose: "brazos abiertos", giro: 0.3, semilla: 6 });
  p.nino(g, t, 620, 1880, 1.1, { cara: "ríe", pose: "brazos abiertos", giro: -0.3, semilla: 7 });
  p.recuerdo(g, 1);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.6 });
}
