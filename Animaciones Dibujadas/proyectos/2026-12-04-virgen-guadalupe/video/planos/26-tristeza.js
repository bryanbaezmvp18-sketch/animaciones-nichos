import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Y cuando la tristeza vuelva a mi corazón,» Barrido: sentado junto a la ventana con lluvia, la tristeza le quita el
// color a todo.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "barrido";
const T0 = f(10).inicio, Ttr = f(10).t("tristeza"), Tfin = f(10).t("recuerdame");
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-noche", t, T0, Tfin, { oscuro: 0.25, z0: 1.05, z1: 1.12 });
  p.el(g, t, 540, 1860, 1.15, { postura: "sentada", silla: false, cara: "triste", pose: "abajo", giro: 0.3, semilla: 2 });
  p.lluvia(g, t, 0.7);
  p.gris(g, 0.85 * su(tr(t, Ttr - 0.2, Ttr + 0.8)));
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.5 });
}
