import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Cubre con tu manto a sus hijos,» Destello: el hijo, en el parque; el manto verde de estrellas se abre sobre él.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "destello";
const T0 = f(7).inicio, Tfin = f(7).t("acompaña");
export function dibuja(g, t) {
  p.fondo(g, "parque-dia", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  Q(g, t, M.HIJO, 540, 1880, 1.15, { cara: k.expresion("neutra", "paz", su(tr(t, T0 + 0.4, T0 + 1))), pose: "abajo", semilla: 9 });
  p.mantoArco(g, t, 540, 1450, 520, su(tr(t, T0, T0 + 0.8)));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
