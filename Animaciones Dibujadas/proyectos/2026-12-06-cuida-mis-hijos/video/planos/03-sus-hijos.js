import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «sino lo que pueda sucederles a sus hijos.» Barrido al parque: la madre lleva de la mano a su hijo y a su hija, y los
// mira con miedo.
export const desde = (vv) => vv.frase(1).t("sino");
export const entrada = "barrido";
const T0 = f(1).t("sino"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parque-dia", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  k.deLaMano(g, t, M.MADRE, { ...M.NINO, esc: 0.75 }, 420, 1880, 1.05, { sep: 330, A: { cara: "preocupada" }, B: { cara: "feliz" } });
  Q(g, t, M.NINA, 220, 1880, 0.72, { cara: "feliz", pose: "saluda", semilla: 12 });
  k.objeto(g, "globo", 860, 1050, 0.8, { t, color: "#e84a5a" });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
