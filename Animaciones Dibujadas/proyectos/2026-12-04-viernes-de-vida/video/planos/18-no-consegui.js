import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «no conseguí todo lo que quería,» Barrido: su lista de sueños de la semana; los tacha uno por uno.
export const desde = (vv) => vv.frase(8).t("no");
export const entrada = "barrido";
const T0 = f(8).t("no"), Tfin = f(8).t("pero");
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.45, z0: 1.1, z1: 1.16 });
  p.suenos(g, t, 540, 1100, 1.6, tr(t, T0 + 0.2, Tfin - 0.2));
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
