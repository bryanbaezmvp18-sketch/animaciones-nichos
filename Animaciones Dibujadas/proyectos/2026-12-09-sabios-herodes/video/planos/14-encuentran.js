import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../herodes.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…hasta encontrar a Jesús junto a María.» Destello: la estrella se detiene; dentro de la casa, María sostiene al Niño Jesús, rodeados de luz.
export const desde = (vv) => vv.frase(7).t("encontrar");
export const entrada = "destello";
const T0 = f(7).t("encontrar"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.fondo(g, "casa-humilde", t, T0, Tfin, { z0: 1.12, z1: 1.04, oscuro: 0.3 });
  k.rayosLuz(g, t, 540, -100, 0, 500, 1700, 0.5);
  k.brillo(g, 540, 1200, 700, "255,230,170", 0.6 + 0.15 * Math.sin(t * 2));
  p.fig(g, t, p.MARIA, 540, 1830, 1.15, { cara: k.expresion("paz", "sonrie", ap(t, f(7).t("jesus"), f(7).t("maria"))), pose: "sostiene", bebe: { cara: "sonrie" } });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.5 });
}
