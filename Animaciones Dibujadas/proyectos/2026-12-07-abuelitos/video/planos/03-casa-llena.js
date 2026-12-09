import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
// «Personas que antes tenían la casa llena de hijos, risas y abrazos…» El recuerdo: la mesa llena de familia (cálido, sepia suave). Paneo lateral.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "fundido";
const T0 = f(2).inicio, Tfin = f(2).t("hoy") - 0.3;
export function dibuja(g, t) {
  p.foto(g, "03-casa-llena", tr(t, T0, Tfin), { z0: 1.12, z1: 1.12, x0: 60, x1: -60 }, { t, sepia: 0.3, calido: 0.25 });
  p.polvo(g, t, { x: 700, y: 600, al: 0.7 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.3, bokeh: 0.15, vineta: 0.7, aire: 0.5 });
}
