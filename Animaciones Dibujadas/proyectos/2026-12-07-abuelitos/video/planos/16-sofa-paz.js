import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
// «Señor, llena sus corazones de paz y sus hogares de amor.» Los dos abuelitos en el sofá, de noche, ella recostada en su hombro; la lámpara cálida.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "fundido";
const T0 = f(10).inicio, Tfin = f(11).inicio;
export function dibuja(g, t) {
  p.foto(g, "16-sofa-paz", tr(t, T0, Tfin), { z0: 1.12, z1: 1.03, x0: -30, x1: 0 }, { t });
  k.luzCalida(g, 650, 600, 600, 0.35 * su(tr(t, T0, Tfin)));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.3, bokeh: 0.15, vineta: 0.7, aire: 0.5 });
}
