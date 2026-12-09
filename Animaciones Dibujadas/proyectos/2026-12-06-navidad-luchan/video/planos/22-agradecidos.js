import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «más corazones agradecidos» Barrido: la familia, con la mano en el pecho; suben corazones.
export const desde = (vv) => vv.frase(10).t("corazones") - 0.26;
export const entrada = "barrido";
const T0 = f(10).t("corazones") - 0.26, Tfin = f(10).t("y");
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.1 });
  p.luces(g, t, 600, 1);
  [[p.PAPA, 140, 4], [p.MAMI, 340, 5], [p.EL, 540, 2], [p.ELLA, 740, 17], [p.HIJA, 930, 19]].forEach(([P, x, s]) => Q(g, t, P, x, 1870, P === p.HIJA ? 0.7 : 0.82, { cara: "paz", pose: "mano al pecho", giro: (540 - x) / 1100, semilla: s }));
  p.corazonesSuben(g, t, 540, 1200, tr(t, T0, Tfin + 0.5));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
