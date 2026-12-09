import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «como ellos me cuidaron a mí.» Zoom al recuerdo: su papá joven, en el mismo parque, le enseña a caminar de la mano
// cuando era niño.
export const desde = (vv) => vv.frase(7).t("como");
export const entrada = "zoom";
const T0 = f(7).t("como"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.12, z1: 1.05 });
  const a = t - T0;
  k.deLaMano(g, t, { ...p.PAPAJ, cara: "sonrie", esc: 1.15 }, { ...p.NINO, cara: "ríe", esc: 1.15 }, 540, 1880, 1.15, { paso: a * 4, sep: 300 });
  p.recuerdo(g, 1);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
