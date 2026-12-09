import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Padre celestial, bendice mis pasos» Fundido: camina por el parque y detrás de ella se van encendiendo sus huellas de luz.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "fundido";
const T0 = f(4).inicio, Tfin = f(4).t("y");
export function dibuja(g, t) {
  p.fondo(g, "parque-dia", t, T0, Tfin, { z0: 1.06, z1: 1.12 });
  const x = mz(300, 700, u(t));
  p.huellas(g, t, [[200, 1880, 1.0], [260, 1840, 1.0], [330, 1885, 1.05], [400, 1840, 1.05], [470, 1885, 1.1], [540, 1840, 1.1]], tr(t, f(4).t("bendice") - 0.4, Tfin));
  p.mami(g, t, x, 1820, 1.0, { cara: "paz", pose: "abajo", paso: t * 5, semilla: 8 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
