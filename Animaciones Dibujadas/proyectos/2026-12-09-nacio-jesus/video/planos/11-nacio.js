import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../navidad.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «¡El Salvador del mundo nació» Zoom: María sostiene en brazos al Niño recién nacido; José a su lado; una luz dorada los envuelve.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "zoom";
const T0 = f(5).inicio, Tfin = f(5).t("y");
export function dibuja(g, t) {
  p.fondo(g, "pesebre-belen", t, T0, Tfin, { z0: 1.16, z1: 1.06, oscuro: 0.35 });
  k.brillo(g, 540, 1300, 800, "255,226,150", 0.6 + 0.2 * Math.sin(t * 2));
  p.fig(g, t, p.JOSE, 330, 1820, 1.05, { cara: "sonrie", pose: "manos al pecho", giro: 0.35 });
  p.fig(g, t, p.MARIA, 660, 1820, 1.1, { cara: "sonrie", pose: "sostiene", giro: -0.2, bebe: { cara: "paz" } });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.5 });
}
