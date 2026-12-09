import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../herodes.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Pero la historia del nacimiento de Jesús no terminó aquella noche…» El establo brilla bajo la estrella; la cámara se aleja rápido y el cielo gira, como pasando la página de la noche.
export const desde = 0;
const T0 = 0, Tfin = f(1).t("porque");
export function dibuja(g, t) {
  const z = mz(1.6, 1.0, su(tr(t, 0, 1.6)));
  p.zoomEn(g, 540, 1300, z, () => {
    p.cieloNoche(g, t, { n: 130 });
    g.fillStyle = "#120c18"; g.fillRect(-600, 1600, 2280, 900);
    p.establo(g, t, 540, 1620, 1.2, 1);
    k.brillo(g, 540, 1300, 700, "255,226,150", 0.6);
  });
  p.estrellaBelen(g, t, 540, mz(700, 480, su(tr(t, 0, 1.6))), 70, 1);
  const n = ap(t, f(1).t("noche") - 0.2, Tfin);
  if (n > 0) { g.save(); g.fillStyle = `rgba(10,6,20,${0.35 * n})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  p.velo(g);
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.5 });
}
