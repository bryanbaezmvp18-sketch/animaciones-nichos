import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
// «Hay abuelitos que pasan todo el día esperando una llamada…» La abuelita, sentada junto al teléfono, espera. Dolly-in lento; polvo en la luz.
export const desde = 0;
const T0 = 0, Tfin = f(1).t("y");
export function dibuja(g, t) {
  p.foto(g, "01-espera", tr(t, T0, Tfin), { z0: 1.0, z1: 1.14, y0: 0, y1: 60 }, { t });
  p.polvo(g, t, { x: 760, y: 700 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.3, bokeh: 0.15, vineta: 0.7, aire: 0.5 });
}
