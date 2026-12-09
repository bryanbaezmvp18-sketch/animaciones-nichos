import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
// Â«Y a nosotros, SeÃ±or, recuÃ©rdanos que algÃºn dÃ­a tambiÃ©n envejeceremos. EnsÃ©Ã±anos a llamarlos,Â» De noche, en su cuarto de la ciudad, el nieto mira el contacto Â«AbuelaÂ» en su celular.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "fundido";
const T0 = f(7).inicio, Tfin = f(8).t("visitarlos") - 0.4;
export function dibuja(g, t) {
  p.foto(g, "11-nieto-celular", tr(t, T0, Tfin), { z0: 1.02, z1: 1.16, x0: 30, x1: 0, y0: 0, y1: 60 }, { t });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.3, bokeh: 0.15, vineta: 0.7, aire: 0.5 });
}
