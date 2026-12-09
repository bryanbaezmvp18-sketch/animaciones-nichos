import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../navidad.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…el mundo estaba a punto de presenciar» Zoom: el planeta Tierra gira en la oscuridad; un rayo de la estrella toca un punto y brilla.
export const desde = (vv) => vv.frase(1).t("el");
export const entrada = "zoom";
const T0 = f(1).t("el"), Tfin = f(1).t("acontecimientos") - 0.1;
export function dibuja(g, t) {
  p.cieloNoche(g, t, { a: "#0a0c20", b: "#020208", n: 140 });
  const z = mz(1.0, 1.25, u(t));
  p.zoomEn(g, 540, 1150, z, () => {
    k.tierra(g, 540, 1150, 380, t * 0.08);
    p.estrellaBelen(g, t, 880, 450, 40, 1);
    const l = ap(t, f(1).t("punto"), f(1).t("presenciar"));
    g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = `rgba(255,226,150,${0.6 * l})`; g.lineWidth = 10; g.beginPath(); g.moveTo(880, 450); g.lineTo(mz(880, 640, l), mz(450, 930, l)); g.stroke(); g.restore();
    k.brillo(g, 640, 930, 140, "255,236,180", l);
  });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
