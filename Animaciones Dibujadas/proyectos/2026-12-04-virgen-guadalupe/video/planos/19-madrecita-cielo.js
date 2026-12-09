import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Madrecita de Guadalupe,» Barrido hacia arriba: la Virgen en el cielo de noche, sobre la ciudad, rodeada de estrellas.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido-v";
const T0 = f(7).inicio, Tfin = f(7).t("cubre");
export function dibuja(g, t) {
  p.fondo(g, "cielo-estrellado", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  p.virgen(g, t, 540, mz(1760, 1700, su(tr(t, T0, Tfin))), 1.05, { cara: "paz" });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
