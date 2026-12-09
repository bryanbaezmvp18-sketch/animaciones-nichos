import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «motivos para sonreír.» Barrido al parque: su hija corre a sus brazos y él ríe.
export const desde = (vv) => vv.frase(10).t("motivos");
export const entrada = "barrido";
const T0 = f(10).t("motivos"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = su(tr(t, T0, Tfin - 0.2));
  p.el(g, t, 380, 1850, 1.1, { cara: "ríe", pose: "brazos abiertos", giro: 0.3, semilla: 2 });
  Q(g, t, p.HIJA, mz(860, 600, u), 1870, 0.9, { cara: "ríe", pose: "brazos abiertos", giro: -0.4, corre: u < 0.95, paso: (t - T0) * 9, semilla: 19 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
