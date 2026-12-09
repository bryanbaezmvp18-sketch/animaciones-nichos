import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
// «…ni alguien que los escuche con cariño.» El nieto, sentado a su lado, le toma la mano y la escucha.
export const desde = (vv) => vv.frase(6).t("ni");
export const entrada = "fundido";
const T0 = f(6).t("ni"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.foto(g, "10-escucha", tr(t, T0, Tfin), { z0: 1.04, z1: 1.14, x0: 0, x1: -30 }, { t });
  p.polvo(g, t, { x: 700, y: 600, al: 0.6 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.3, bokeh: 0.15, vineta: 0.7, aire: 0.5 });
}
