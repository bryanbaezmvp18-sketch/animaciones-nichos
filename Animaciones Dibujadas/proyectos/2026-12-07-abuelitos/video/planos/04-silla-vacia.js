import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
// «…y que hoy comen solos, mirando una silla vacía.» La misma mesa, hoy: come sola frente a la silla vacía. Dolly-in.
export const desde = (vv) => vv.frase(2).t("hoy") - 0.3;
export const entrada = "fundido";
const T0 = f(2).t("hoy") - 0.3, Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.foto(g, "04-silla-vacia", tr(t, T0, Tfin), { z0: 1.02, z1: 1.14, x0: -20, x1: 20 }, { t, frio: 0.15 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.3, bokeh: 0.15, vineta: 0.7, aire: 0.5 });
}
