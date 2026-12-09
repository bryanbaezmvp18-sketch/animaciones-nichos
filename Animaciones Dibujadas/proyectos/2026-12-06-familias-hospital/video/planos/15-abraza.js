import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Abraza también a esas familias» Destello al pasillo: Jesús abraza a la madre cansada.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "destello";
const T0 = f(8).inicio, Tfin = f(8).t("que");
export function dibuja(g, t) {
  p.fondo(g, "hospital-pasillo", t, T0, Tfin, { z0: 1.1, z1: 1.04 });
  k.rayosLuz(g, t, 540, -200, 0, 800, 1900, 0.5);
  k.abrazoLado(g, t, { tipo: "jesus" }, M.MADRE, 540, 1880, 1.1, { caraA: "paz", caraB: "llora", juntos: su(tr(t, T0, T0 + 0.7)), luz: 0.5 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
