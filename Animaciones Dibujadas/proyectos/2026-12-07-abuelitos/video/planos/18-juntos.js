import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
// «…quizás tu voz sea la alegría que lleva días esperando. Amén.» Los tres juntos a la mesa, riendo; la silla ya no está vacía. Dolly-out lento.
export const desde = (vv) => vv.frase(11).t("quizas");
export const entrada = "fundido";
const T0 = f(11).t("quizas"), Tfin = v.duracion;
export function dibuja(g, t) {
  p.foto(g, "18-juntos", tr(t, T0, Tfin), { z0: 1.16, z1: 1.02, y0: 40, y1: 0 }, { t, calido: 0.15 });
  p.polvo(g, t, { x: 800, y: 600, al: 0.7 }); k.palabraAnimada(g, "AMÉN", 540, 1500, t, f(12).t("amen") - 0.02, { tam: 130 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.3, bokeh: 0.15, vineta: 0.7, aire: 0.5 });
}
