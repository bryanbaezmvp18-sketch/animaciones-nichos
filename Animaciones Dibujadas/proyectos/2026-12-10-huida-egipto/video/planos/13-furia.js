import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Pero cuando Herodes descubrió que los sabios no regresarían, se llenó de furia.» Destello: Herodes se levanta del trono gritando; con «furia» la pantalla tiembla, la sala se pone roja y su sombra crece.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "destello";
const T0 = f(9).inicio, Tfin = f(10).inicio;
export function dibuja(g, t) {
  const fu = ap(t, f(9).t("lleno") - 0.2, f(9).t("furia") + 0.15);
  p.salaTrono(g, t, { rojo: 0.2 + 0.8 * fu });
  const tb = fu * Math.sin(t * 45) * 10;
  p.sombraRey(g, t, 540, 1700, mz(1.4, 2.3, fu), 0.5 + 0.5 * fu);
  p.trono(g, 540 + tb, 1760, 1.0);
  const lev = ap(t, f(9).t("regresarian") - 0.2, f(9).t("regresarian") + 0.3);
  p.fig(g, t, p.HERODES, 540 + tb, 1760, 1.0, { postura: lev > 0.5 ? "de pie" : "sentada", silla: false, cara: k.expresion("sorpresa", "preocupada", fu), pose: k.poseFrente("abajo", "manos al cielo", fu), habla: fu });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
