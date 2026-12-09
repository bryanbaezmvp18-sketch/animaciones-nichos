import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
// «…y lo más triste es que, a veces, esa llamada nunca llega.» El teléfono, en silencio. Corte por objeto; la cámara se acerca despacio y la luz se apaga un poco.
export const desde = (vv) => vv.frase(1).t("y");
export const entrada = "fundido";
const T0 = f(1).t("y"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.foto(g, "02-telefono", tr(t, T0, Tfin), { z0: 1.05, z1: 1.18, x0: 0, x1: 30 }, { t, oscuro: 0.25 * su(tr(t, T0, Tfin)) });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.3, bokeh: 0.15, vineta: 0.7, aire: 0.5 });
}
