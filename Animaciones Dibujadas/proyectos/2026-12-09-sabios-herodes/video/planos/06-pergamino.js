import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../herodes.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Convencidos de que anunciaba el nacimiento de un rey,» Zoom: un pergamino antiguo se desenrolla; aparece la estrella dibujada y, con «rey», una corona.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "zoom";
const T0 = f(3).inicio, Tfin = f(3).t("emprendieron");
export function dibuja(g, t) {
  p.oscuro(g, "#4a3424", "#120a06");
  k.luzCalida(g, 540, 1000, 900, 0.7);
  p.zoomEn(g, 540, 1000, mz(1.0, 1.1, u(t)), () => p.pergamino(g, t, 540, 1000, 1.05, tr(t, T0, f(3).t("anunciaba") + 0.3), ap(t, f(3).t("rey") - 0.2, f(3).t("rey") + 0.3)));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
