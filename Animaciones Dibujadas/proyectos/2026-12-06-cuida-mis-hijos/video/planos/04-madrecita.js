import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Madrecita de Guadalupe,» Destello al cielo: la Virgen con su resplandor; caen rosas.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "destello";
const T0 = f(2).inicio, Tfin = f(2).t("hoy");
export function dibuja(g, t) {
  p.fondo(g, "cielo-nubes", t, T0, Tfin, { z0: 1.1, z1: 1.04 });
  const u = su(tr(t, T0, T0 + 0.7));
  p.zoomEn(g, 540, 1100, mz(1.12, 1.0, su(tr(t, T0, Tfin))), () => p.virgen(g, t, 540, 1700, 1.05, { al: u }));
  p.lluviaRosas(g, t, u, 20);
  M.veloArriba(g, 0.3);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
