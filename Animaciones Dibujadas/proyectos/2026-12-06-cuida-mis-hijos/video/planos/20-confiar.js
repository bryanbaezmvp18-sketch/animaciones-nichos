import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Madrecita, enséñame también a confiar» Destello: la madre ora tranquila; detrás, la Virgen la acompaña con su luz.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "destello";
const T0 = f(9).inicio, Tfin = f(9).t("y");
export function dibuja(g, t) {
  p.fondo(g, "iglesia-amanecer", t, T0, Tfin, { z0: 1.1, z1: 1.04 });
  p.virgen(g, t, 540, 1350, 0.75, { al: 0.85 });
  Q(g, t, M.MADRE, 540, 1920, 1.15, { cara: "ora", pose: "orando", luz: 0.5, semilla: 21 });
  M.veloArriba(g, 0.3);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
