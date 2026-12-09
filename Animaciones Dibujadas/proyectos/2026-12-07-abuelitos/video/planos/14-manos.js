import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
// «Porque esas manos que hoy tiemblan» Las manos arrugadas de la abuelita sostienen las del nieto (un leve temblor).
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "fundido";
const T0 = f(9).inicio, Tfin = f(9).t("fueron");
export function dibuja(g, t) {
  p.foto(g, "14-manos", tr(t, T0, Tfin), { z0: 1.06, z1: 1.16, x0: 0, x1: 0, y0: 0, y1: -40 }, { t });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.3, bokeh: 0.15, vineta: 0.7, aire: 0.5 });
}
