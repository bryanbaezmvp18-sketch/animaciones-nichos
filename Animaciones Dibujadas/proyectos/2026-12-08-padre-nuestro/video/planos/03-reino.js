import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../padre.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «Venga a nosotros tu reino.» Fundido: sobre un pueblito al amanecer, la luz del cielo baja y lo llena de oro.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "fundido";
const T0 = f(2).inicio, Tfin = f(2).t("hagase");
export function dibuja(g, t) {
  p.oscuro(g, "#f2a65a", "#4a2a4a");
  k.brillo(g, 540, 700, 900, "255,214,150", 0.7);
  p.zoomEn(g, 540, 1500, mz(1.0, 1.1, u(t)), () => p.pueblito(g, t, 1450, su(tr(t, T0, f(2).t("reino")))));
  k.rayosLuz(g, t, 540, -100, 0, 900, 1700, 0.8 * su(tr(t, T0, f(2).t("reino") + 0.2)));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
