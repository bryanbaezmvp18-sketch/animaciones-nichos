import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «cuando eras pequeño» Barrido a un recuerdo: su papá joven lo lleva de la mano por el parque, caminando hacia la cámara.
export const desde = (vv) => vv.frase(1).t("cuidaron");
export const entrada = "barrido";
const T0 = f(1).t("cuidaron"), Tfin = f(1).t("tambien");
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.14, y0: 1000, y1: 960 });
  const a = t - T0;
  k.deLaMano(g, t, { ...p.PAPAJ, cara: "sonrie", esc: 1.25 }, { ...p.NINO, cara: "ríe", esc: 1.25 }, 540, mz(1820, 1900, su(tr(t, T0, Tfin))), 1.25, { paso: a * 6, sep: 300 });
  p.recuerdo(g, 1);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.6 });
}
