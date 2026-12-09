import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «dame paciencia para cuidarlos» Barrido: él camina despacio con su papá del brazo, sonriendo, sin prisa, por el parque.
export const desde = (vv) => vv.frase(7).t("dame");
export const entrada = "barrido";
const T0 = f(7).t("dame"), Tfin = f(7).t("como");
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const a = t - T0;
  k.deLaMano(g, t, { ...p.EL, cara: "sonrie", esc: 1.1 }, { ...p.PAPA, cara: "sonrie", esc: 1.05 }, 540, 1870, 1.1, { paso: a * 3.5, sep: 300 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
