import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Madrecita de Guadalupe,» Destello: la Virgen, más cerca, con las rosas que caen.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "destello";
const T0 = f(10).inicio, Tfin = f(10).t("que");
export function dibuja(g, t) {
  p.fondo(g, "iglesia-amanecer", t, T0, Tfin, { z0: 1.1, z1: 1.04 });
  p.zoomEn(g, 540, 1000, mz(1.2, 1.3, su(tr(t, T0, Tfin))), () => p.virgen(g, t, 540, 1750, 1.0, { cara: "paz" }));
  p.lluviaRosas(g, t, 1, 22, 7);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
