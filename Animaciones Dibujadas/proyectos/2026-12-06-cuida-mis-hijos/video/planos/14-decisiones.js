import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «acompáñalos en sus decisiones» Barrido al camino: el hijo, pensando qué camino tomar; una luz dorada a su lado.
export const desde = (vv) => vv.frase(6).t("acompáñalos");
export const entrada = "barrido";
const T0 = f(6).t("acompáñalos"), Tfin = f(6).t("guíalos") - 0.15;
export function dibuja(g, t) {
  p.fondo(g, "desierto-camino", t, T0, Tfin, { z0: 1.05, z1: 1.1 });
  Q(g, t, { ...M.HIJO, mochila: true }, 520, 1880, 1.1, { cara: "preocupada", pose: "en la cintura", giro: 0.2, semilla: 9 });
  k.brillo(g, 760, 1200, 360, "255,226,160", 0.5 + 0.1 * Math.sin(t * 3));
  k.particulas(g, t, { tipo: "polvo", n: 30 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
