import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
// Â«â€¦y abrazarlos mientras todavÃ­a podemos.Â» El abrazo en la puerta. Dolly-in.
export const desde = (vv) => vv.frase(8).t("abrazarlos");
export const entrada = "fundido";
const T0 = f(8).t("abrazarlos"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.foto(g, "13-abrazo", tr(t, T0, Tfin), { z0: 1.02, z1: 1.14, y0: 0, y1: 60 }, { t, calido: 0.15 });
  k.luzCalida(g, 600, 900, 700, 0.3);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.3, bokeh: 0.15, vineta: 0.7, aire: 0.5 });
}
