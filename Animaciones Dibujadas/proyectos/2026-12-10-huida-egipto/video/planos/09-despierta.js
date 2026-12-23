import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «José despertó y, sin perder tiempo, tomó a María y al pequeño Jesús.» Zoom: José se levanta de un salto y María toma al Niño en brazos, preocupados.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "zoom";
const T0 = f(6).inicio, Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.fondo(g, "pesebre-belen", t, T0, Tfin, { z0: 1.1, z1: 1.02, oscuro: 0.55 });
  k.luzCalida(g, 540, 1200, 700, 0.6);
  const d = ap(t, T0, f(6).t("desperto") + 0.2), mm = ap(t, f(6).t("tomo") - 0.2, f(6).t("maria") + 0.2);
  p.fig(g, t, p.JOSE, 360, 1830, 1.05, { postura: 1 - d, cara: k.expresion("cansada", "sorpresa", d), pose: k.poseFrente("manos al pecho", "mano extendida", mm), giro: 0.35 });
  p.fig(g, t, p.MARIA, 720, 1830, 1.0, { postura: 1 - mm, cara: "preocupada", pose: "sostiene", bebe: { cara: "paz" }, giro: -0.3 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
