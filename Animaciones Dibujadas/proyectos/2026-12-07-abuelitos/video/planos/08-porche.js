import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
// «Dios mío, acompáñalos en sus días de soledad.» El abuelo en su porche al atardecer, mirando la calle vacía; una luz cálida lo envuelve.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "fundido";
const T0 = f(5).inicio, Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.foto(g, "08-abuelo-porche", tr(t, T0, Tfin), { z0: 1.1, z1: 1.04, x0: 40, x1: -20 }, { t });
  k.luzCalida(g, 300, 1100, 700, 0.45 * su(tr(t, f(5).t("acompanalos"), Tfin))); p.polvo(g, t, { x: 600, y: 800, al: 0.6 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.3, bokeh: 0.15, vineta: 0.7, aire: 0.5 });
}
