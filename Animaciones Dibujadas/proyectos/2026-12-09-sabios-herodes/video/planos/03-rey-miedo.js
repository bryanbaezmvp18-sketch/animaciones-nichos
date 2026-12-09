import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../herodes.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…un poderoso rey comenzaba a sentir miedo.» Barrido vertical: en un palacio oscuro, el rey Herodes en su trono; detrás crece su sombra enorme y la sala se tiñe de rojo con «miedo».
export const desde = (vv) => vv.frase(1).t("un");
export const entrada = "barrido-v";
const T0 = f(1).t("un"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  const r = ap(t, f(1).t("sentir") - 0.2, f(1).t("miedo") + 0.3);
  p.salaTrono(g, t, { rojo: r });
  p.zoomEn(g, 540, 1300, mz(1.0, 1.18, u(t)), () => {
    p.sombraRey(g, t, 540, 1500, mz(1.4, 2.0, r), 0.4 + 0.6 * r);
    p.trono(g, 540, 1560, 1.1);
    p.fig(g, t, p.HERODES, 540, 1560, 1.05, { postura: "sentada", silla: false, cara: k.expresion("neutra", "preocupada", r), pose: k.poseFrente("abajo", "manos al pecho", r) });
  });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
