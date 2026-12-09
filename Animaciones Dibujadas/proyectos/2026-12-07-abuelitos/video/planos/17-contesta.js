import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
// «Y si tienes un abuelito con vida, llámalo hoy…» Suena el teléfono y la abuelita contesta con una sonrisa enorme.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "fundido";
const T0 = f(11).inicio, Tfin = f(11).t("quizas");
export function dibuja(g, t) {
  p.foto(g, "17-contesta", tr(t, T0, Tfin), { z0: 1.04, z1: 1.16, y0: 0, y1: 80 }, { t, calido: 0.12 });
  p.suena(g, t, 760, 560, 1 - su(tr(t, f(11).t("llamalo"), f(11).t("llamalo") + 0.5)));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.3, bokeh: 0.15, vineta: 0.7, aire: 0.5 });
}
