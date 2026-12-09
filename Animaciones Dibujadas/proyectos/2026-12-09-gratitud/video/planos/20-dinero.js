import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…el dinero jamás podrá comprar.» Destello: una balanza con billetes y monedas de un lado y un corazón del otro; el corazón pesa más.
export const desde = (vv) => vv.frase(12).t("dinero") - 0.2;
export const entrada = "destello";
const T0 = f(12).t("dinero") - 0.2, Tfin = f(13).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#4a3040", "#120a10");
  k.brillo(g, 540, 1100, 800, "255,214,150", 0.35);
  p.zoomEn(g, 540, 1100, mz(1.06, 1.0, u(t)), () => p.balanza(g, t, 540, 900, 1.15, ap(t, f(12).t("jamas"), f(12).t("comprar") + 0.2)));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
