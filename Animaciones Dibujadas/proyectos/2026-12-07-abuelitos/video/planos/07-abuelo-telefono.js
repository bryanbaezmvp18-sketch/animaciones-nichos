import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
// «…y por ese abuelo que dice estar bien, aunque extraña profundamente a su familia.» El abuelo al teléfono: sonríe, pero sus ojos están tristes. La cámara se acerca a su cara.
export const desde = (vv) => vv.frase(4).t("y");
export const entrada = "fundido";
const T0 = f(4).t("y"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.foto(g, "07-abuelo-telefono", tr(t, T0, Tfin), { z0: 1.04, z1: 1.22, x0: 0, x1: -40, y0: 0, y1: 140 }, { t, frio: 0.12 * su(tr(t, f(4).t("aunque"), Tfin)) });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.3, bokeh: 0.15, vineta: 0.7, aire: 0.5 });
}
