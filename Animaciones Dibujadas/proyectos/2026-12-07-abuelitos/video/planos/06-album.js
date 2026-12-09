import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
// «Por esa abuelita que mira fotografías de sus nietos» Mira el álbum de sus nietos con una sonrisa nostálgica. Dolly-in hacia sus manos.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "fundido";
const T0 = f(4).inicio, Tfin = f(4).t("y");
export function dibuja(g, t) {
  p.foto(g, "06-album", tr(t, T0, Tfin), { z0: 1.04, z1: 1.16, y0: 0, y1: -80 }, { t });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.3, bokeh: 0.15, vineta: 0.7, aire: 0.5 });
}
