import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…que he olvidado agradecer todo lo que tengo.» Barrido: levanta la cara y a su lado están su esposo y sus hijos en el sofá; la lámpara se enciende cálida.
export const desde = (vv) => vv.frase(3).t("olvidado") - 0.25;
export const entrada = "barrido";
const T0 = f(3).t("olvidado") - 0.25, Tfin = f(4).inicio;
export function dibuja(g, t) {
  const l = ap(t, f(3).t("agradecer") - 0.2, f(3).t("tengo"));
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.12, z1: 1.02, oscuro: 0.4 * (1 - l) });
  k.luzCalida(g, 540, 1100, 900, 0.7 * l);
  p.quien(g, t, p.ESPOSO, 260, 1760, 1.0, { postura: "sentada", silla: false, cara: "sonrie", pose: "manos al pecho", giro: 0.3, semilla: 71 });
  p.mami(g, t, 540, 1780, 1.05, { postura: "sentada", silla: false, cara: k.expresion("triste", "feliz", l), pose: k.poseFrente("abajo", "manos al pecho", l), semilla: 7 });
  p.quien(g, t, p.NINO, 780, 1800, 0.8, { cara: "feliz", pose: "saluda", giro: -0.3, semilla: 72 });
  p.quien(g, t, p.NINA, 930, 1800, 0.75, { cara: "sonrie", pose: "manos al pecho", giro: -0.3, semilla: 73 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
