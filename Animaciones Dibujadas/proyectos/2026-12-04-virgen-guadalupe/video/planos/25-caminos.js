import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «incluso cuando no comprenda sus caminos.» Barrido al camino con niebla: camina hacia el fondo, hacia una luz que no
// alcanza a ver bien.
export const desde = (vv) => vv.frase(9).t("incluso");
export const entrada = "barrido";
const T0 = f(9).t("incluso"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  p.fondo(g, "camino-niebla", t, T0, Tfin, { z0: 1.05, z1: 1.14 });
  const u = su(tr(t, T0, Tfin));
  k.brillo(g, 640, 1000, 500, "255,236,200", 0.6);
  k.rayosLuz(g, t, 640, 900, Math.PI / 2, 400, 900, 0.4);
  p.el(g, t, mz(480, 600, u), mz(1880, 1500, u), mz(1.1, 0.55, u), { cara: "neutra", giro: 0.2, paso: (t - T0) * 5, semilla: 2 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5, velo: 0.9 });
}
