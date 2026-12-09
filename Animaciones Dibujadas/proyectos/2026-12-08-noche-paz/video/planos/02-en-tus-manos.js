import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../noche.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «…poner en tus manos todas mis preocupaciones.» Zoom: el cielo de noche; él, pequeño abajo, levanta las manos y sus preocupaciones (nubecitas oscuras) suben hasta dos manos de luz que las reciben y se vuelven luz.
export const desde = (vv) => vv.frase(1).t("poner") - 0.1;
export const entrada = "zoom";
const T0 = f(1).t("poner") - 0.1, Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.fondo(g, "cielo-estrellado", t, T0, Tfin, { z0: 1.1, z1: 1.18, y0: 1000, y1: 940 });
  p.noche(g, 0.25);
  p.manosArriba(g, 540, 560, 1.15, su(tr(t, T0, f(1).t("manos") + 0.2)));
  p.el(g, t, 540, 1850, 0.75, { cara: "ora arriba", pose: "manos al cielo", semilla: 2 });
  p.nubecitas(g, t, [540, 1300], [540, 640], tr(t, f(1).t("tus"), f(1).t("preocupaciones") + 0.6), { n: 7, r: 70 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
