import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
// Â«â€¦visitarlosÂ» El nieto llega a la puerta con flores y pan dulce; la abuelita se tapa la boca, emocionada.
export const desde = (vv) => vv.frase(8).t("visitarlos") - 0.4;
export const entrada = "fundido";
const T0 = f(8).t("visitarlos") - 0.4, Tfin = f(8).t("abrazarlos");
export function dibuja(g, t) {
  p.foto(g, "12-puerta", tr(t, T0, Tfin), { z0: 1.12, z1: 1.04 }, { t, calido: 0.1 });
  p.polvo(g, t, { x: 300, y: 700, al: 0.6 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.3, bokeh: 0.15, vineta: 0.7, aire: 0.5 });
}
