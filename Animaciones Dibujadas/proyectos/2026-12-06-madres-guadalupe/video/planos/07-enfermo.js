import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Por aquellas que tienen un hijo enfermo,» Barrido al hospital: el hijo, en la cama, con el suero; su madre le
// toma la mano.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "barrido";
const T0 = f(3).inicio, Tfin = f(3).t("las") - 0.15;
export function dibuja(g, t) {
  p.fondo(g, "cuarto-hospital", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  k.objeto(g, "suero", 860, 1860, 1.0, { t });
  Q(g, t, M.ENFERMO, 620, 1860, 1.0, { cara: "cansada", pose: "abajo", semilla: 9 });
  Q(g, t, M.MADRE, 230, 1900, 1.05, { cara: "preocupada", pose: "mano extendida", giro: 0.5, semilla: 21 });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
