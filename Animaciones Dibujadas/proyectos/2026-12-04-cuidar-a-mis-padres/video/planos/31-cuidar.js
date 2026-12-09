import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «para cuidar a quienes dedicaron» Barrido al parque: él camina hacia la cámara de la mano de su mamá, con su papá y su
// bastón al lado.
export const desde = (vv) => vv.frase(12).t("para");
export const entrada = "barrido";
const T0 = f(12).t("para"), Tfin = f(12).t("los");
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const a = t - T0;
  Q(g, t, p.PAPA, 860, 1830, 0.95, { cara: "feliz", pose: "con bastón", baston: true, giro: -0.3, paso: a * 3.5, semilla: 4 });
  k.deLaMano(g, t, { ...p.EL, cara: "sonrie", esc: 1.05 }, { ...p.MAMI, cara: "feliz", esc: 0.95 }, 400, 1860, 1.0, { paso: a * 3.5, sep: 300 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
