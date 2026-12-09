import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «momentos en los que sentí que no podía más.» Barrido a la calle con lluvia: cae de rodillas con la cara en las manos.
export const desde = (vv) => vv.frase(4).t("en");
export const entrada = "barrido";
const T0 = f(4).t("en"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.fondo(g, "calle-noche-lluvia", t, T0, Tfin, { oscuro: 0.3, z0: 1.05, z1: 1.14 });
  p.el(g, t, 540, 1880, 1.25, { postura: "arrodillada", cara: "llora", pose: "cara en las manos", semilla: 2 });
  p.lluvia(g, t, 1);
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.6 });
}
