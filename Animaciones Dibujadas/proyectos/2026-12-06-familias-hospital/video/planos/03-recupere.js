import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «esperando que alguien a quien aman se recupere.» Barrido al cuarto: el hijo, en silla de ruedas y con suero; su papá
// le pone la mano en el hombro.
export const desde = (vv) => vv.frase(1).t("esperando");
export const entrada = "barrido";
const T0 = f(1).t("esperando"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.fondo(g, "cuarto-hospital", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  k.objeto(g, "suero", 880, 1880, 1.0, { t });
  Q(g, t, M.BATA, 600, 1880, 1.05, { ...M.SILLA_RUEDAS, cara: "cansada", pose: "abajo", semilla: 9 });
  Q(g, t, M.PADRE, 260, 1880, 1.1, { cara: "preocupada", pose: "mano extendida", giro: 0.45, semilla: 4 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
