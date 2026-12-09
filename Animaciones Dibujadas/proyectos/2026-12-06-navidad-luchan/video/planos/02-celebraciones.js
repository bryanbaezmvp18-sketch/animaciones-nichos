import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «y celebraciones,» Barrido a la fiesta: brindan y ríen; cae confeti.
export const desde = (vv) => vv.frase(1).t("regalos") - 0.1;
export const entrada = "barrido";
const T0 = f(1).t("regalos") - 0.1, Tfin = f(1).t("hay");
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  p.luces(g, t, 560, 1);
  Q(g, t, p.HERMANO, 260, 1860, 0.95, { cara: "ríe", pose: "saluda", giro: 0.4, semilla: 41 });
  Q(g, t, p.MAMI, 540, 1860, 0.95, { cara: "ríe", pose: "brazos abiertos", semilla: 5 });
  Q(g, t, p.PAPA, 820, 1860, 0.95, { cara: "ríe", pose: "saluda", giro: -0.4, semilla: 4 });
  p.confeti(g, t, 0, 300, 1080, 1100, 1, T0);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
