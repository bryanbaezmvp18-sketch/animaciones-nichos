import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../herodes.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…del rey Herodes, y todo cambió!» Zoom: Herodes, de cerca, se gira de golpe; con «todo cambió» las antorchas se agitan, la sala se pone roja y su sombra se alza.
export const desde = (vv) => vv.frase(5).t("rey");
export const entrada = "zoom";
const T0 = f(5).t("rey"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  const c = ap(t, f(5).t("todo") - 0.1, f(5).t("cambio") + 0.2);
  p.salaTrono(g, t, { rojo: c });
  p.sombraRey(g, t, 540, 2000, mz(1.6, 2.4, c), c);
  const tiembla = c * Math.sin(t * 40) * 6;
  p.zoomEn(g, 540, 1000, mz(1.3, 1.5, u(t)), () => { p.trono(g, 540 + tiembla, 1600, 1.1); p.fig(g, t, p.HERODES, 540 + tiembla, 1600, 1.05, { postura: "sentada", silla: false, cara: k.expresion("neutra", "sorpresa", ap(t, f(5).t("herodes") - 0.1, f(5).t("herodes") + 0.2)), pose: k.poseFrente("abajo", "manos al pecho", c), giro: mz(0.5, 0, ap(t, f(5).t("herodes") - 0.1, f(5).t("herodes") + 0.2)) }); });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
