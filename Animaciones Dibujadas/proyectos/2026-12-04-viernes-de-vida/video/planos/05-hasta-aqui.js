import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «permitirme llegar hasta aquí.» Barrido a la montaña: termina de subir el camino y llega a la cima, al sol.
export const desde = (vv) => vv.frase(2).t("permitirme");
export const entrada = "barrido";
const T0 = f(2).t("permitirme"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = su(tr(t, T0, Tfin - 0.3));
  k.brillo(g, 540, 900, 600, "255,214,150", 0.4 + 0.3 * u);
  p.el(g, t, 540, mz(2000, 1860, u), 1.15, { cara: k.expresion("cansada", "sonrie", u), pose: u > 0.9 ? "brazos abiertos" : "abajo", paso: u < 0.9 ? (t - T0) * 5 : null, semilla: 2 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
