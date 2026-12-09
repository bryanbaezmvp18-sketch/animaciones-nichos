import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «confiando en tu amor maternal.» Destello: él, de rodillas a los pies de la Virgen, que lo mira con ternura; caen rosas.
export const desde = (vv) => vv.frase(11).t("confiando");
export const entrada = "destello";
const T0 = f(11).t("confiando"), Tfin = f(12).inicio;
export function dibuja(g, t) {
  p.fondo(g, "capilla-vitral", t, T0, Tfin, { oscuro: 0.35, z0: 1.12, z1: 1.06 });
  p.virgen(g, t, 650, 1700, 0.95, { cara: "sonrie", inclina: -0.12 });
  p.el(g, t, 300, 1880, 1.0, { postura: "arrodillada", cara: "paz", pose: "orando", giro: 0.5, luz: 0.8, semilla: 2 });
  p.lluviaRosas(g, t, 0.8, 14, 9);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
