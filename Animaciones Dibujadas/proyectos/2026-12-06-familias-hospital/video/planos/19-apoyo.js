import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «ni el apoyo de quienes los aman.» Barrido: la familia rodea a la madre: el papá la abraza y la hija le da la mano.
export const desde = (vv) => vv.frase(9).t("ni");
export const entrada = "barrido";
const T0 = f(9).t("ni"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  p.fondo(g, "hospital-pasillo", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  k.abrazoLado(g, t, M.PADRE, M.MADRE, 470, 1880, 1.1, { caraA: "paz", caraB: "sonrie", juntos: su(tr(t, T0, T0 + 0.6)), luz: 0.3 });
  Q(g, t, M.NINA, 840, 1880, 0.72, { cara: "sonrie", pose: "mano extendida", giro: -0.4, semilla: 12 });
  p.corazonesSuben(g, t, 520, 900, su(tr(t, T0 + 0.4, T0 + 1)));
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
