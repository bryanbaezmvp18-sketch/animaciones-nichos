import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Gracias por cada amanecer,» Fundido: se abren las cortinas y entra el sol de la mañana.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "fundido";
const T0 = f(2).inicio, Tfin = f(2).t("el") - 0.1;
export function dibuja(g, t) {
  p.zoomEn(g, 540, 800, mz(1.15, 1.02, u(t)), () => p.ventanaManana(g, t, ap(t, T0, f(2).t("amanecer") + 0.2)));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
