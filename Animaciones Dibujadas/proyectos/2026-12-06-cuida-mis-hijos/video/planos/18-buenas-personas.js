import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Que encuentren buenas personas en su camino» Barrido al mercado: el hijo y un amigo se saludan; una señora le regala
// pan.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "barrido";
const T0 = f(8).inicio, Tfin = f(8).t("y");
export function dibuja(g, t) {
  p.fondo(g, "mercado", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  Q(g, t, { tipo: "vendedora" }, 180, 1880, 0.95, { cara: "feliz", pose: "sostiene", giro: 0.4, semilla: 30 });
  k.objeto(g, "canasta", 210, 1880, 0.6);
  k.deLaMano(g, t, M.HIJO, M.AMIGO, 640, 1880, 1.05, { sep: 330, A: { cara: "feliz" }, B: { cara: "ríe" } });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
