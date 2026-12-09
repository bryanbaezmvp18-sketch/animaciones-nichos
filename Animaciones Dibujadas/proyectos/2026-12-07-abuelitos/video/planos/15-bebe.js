import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
// «…fueron las mismas que un día nos sostuvieron.» El recuerdo, en sepia: esas mismas manos sosteniendo a un recién nacido.
export const desde = (vv) => vv.frase(9).t("fueron");
export const entrada = "fundido";
const T0 = f(9).t("fueron"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  p.foto(g, "15-bebe", tr(t, T0, Tfin), { z0: 1.14, z1: 1.04 }, { t, sepia: 0.45, calido: 0.2 });
  k.luzCalida(g, 640, 1000, 700, 0.35);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.3, bokeh: 0.15, vineta: 0.7, aire: 0.5 });
}
