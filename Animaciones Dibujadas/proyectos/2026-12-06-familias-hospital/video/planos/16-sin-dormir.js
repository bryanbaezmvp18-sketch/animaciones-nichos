import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «que llevan noches sin dormir» Barrido: la madre, rendida, se queda dormida sentada en la silla del hospital; el reloj
// corre.
export const desde = (vv) => vv.frase(8).t("que");
export const entrada = "barrido";
const T0 = f(8).t("que"), Tfin = f(8).t("y");
export function dibuja(g, t) {
  p.fondo(g, "hospital-pasillo", t, T0, Tfin, { z0: 1.08, z1: 1.16 });
  k.objeto(g, "reloj", 780, 520, 0.8, { t, rapido: 12 });
  Q(g, t, M.MADRE, 480, 1880, 1.15, { postura: "sentada", cara: { cierra: 1, triste: 0.4 }, pose: "abajo", inclina: 0.12, semilla: 21 });
  k.objeto(g, "cobija", 480, 1700, 0.8, { color: "#c86a8a" });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
