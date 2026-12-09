import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Cuida a mis hijos» Destello al parque: el manto verde con estrellas se abre sobre los dos niños.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "destello";
const T0 = f(3).inicio, Tfin = f(3).t("ya") - 0.1;
export function dibuja(g, t) {
  p.fondo(g, "parque-dia", t, T0, Tfin, { z0: 1.08, z1: 1.14 });
  Q(g, t, M.NINO, 400, 1880, 1.05, { cara: "feliz", pose: "abajo", giro: 0.3, semilla: 8 });
  Q(g, t, M.NINA, 680, 1880, 1.0, { cara: "sonrie", pose: "saluda", giro: -0.3, semilla: 12 });
  p.mantoArco(g, t, 540, 1500, 520, su(tr(t, T0, T0 + 0.7)));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
