import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../herodes.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Temiendo perder su poder,» Fundido: la corona de Herodes flota y tiembla sobre su cabeza, a punto de caerse; él la mira preocupado.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "fundido";
const T0 = f(6).inicio, Tfin = f(6).t("pidio");
export function dibuja(g, t) {
  p.salaTrono(g, t, { rojo: 0.6 });
  const pe = ap(t, f(6).t("perder") - 0.2, f(6).t("poder") + 0.2);
  p.zoomEn(g, 540, 900, 1.6, () => p.fig(g, t, p.HERODES, 540, 1700, 1.0, { cara: "preocupada", pose: "manos al cielo", corona: false }));
  const tb = Math.sin(t * 30) * 8 * pe;
  p.corona(g, 540 + tb, mz(470, 330, pe), 1.1, Math.sin(t * 9) * 0.25 * pe, 1);
  k.brillo(g, 540, 360, 300, "255,200,90", 0.5);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
