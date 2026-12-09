import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Señor, quizás esta semana» Barrido al parque al atardecer: sentado solo en un banco, pensativo, mira el cielo.
export const desde = (vv) => vv.frase(8).inicio + 0.6;
export const entrada = "barrido";
const T0 = f(8).inicio + 0.6, Tfin = f(8).t("no");
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  p.el(g, t, 540, 1860, 1.15, { postura: "sentada", cara: k.expresion("neutra", "esperanza", su(tr(t, T0, Tfin))), pose: "abajo", giro: 0.2, semilla: 2 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
