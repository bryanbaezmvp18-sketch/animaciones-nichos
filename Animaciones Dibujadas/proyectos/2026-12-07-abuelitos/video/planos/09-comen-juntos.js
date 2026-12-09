import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
// «Que nunca les falte salud, alimento…» Los dos abuelitos comen juntos, sonriendo. Paneo lateral suave.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "fundido";
const T0 = f(6).inicio, Tfin = f(6).t("ni");
export function dibuja(g, t) {
  p.foto(g, "09-comen-juntos", tr(t, T0, Tfin), { z0: 1.1, z1: 1.14, x0: -50, x1: 40 }, { t, calido: 0.15 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.3, bokeh: 0.15, vineta: 0.7, aire: 0.5 });
}
