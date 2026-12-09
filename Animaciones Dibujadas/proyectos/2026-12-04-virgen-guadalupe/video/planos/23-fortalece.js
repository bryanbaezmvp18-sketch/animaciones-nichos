import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «fortalece a quienes sienten que ya no pueden más.» Barrido: de rodillas, sin fuerzas; una mano de luz se posa en su
// hombro y él levanta la cara con esperanza.
export const desde = (vv) => vv.frase(8).t("fortalece");
export const entrada = "barrido";
const T0 = f(8).t("fortalece"), Tma = f(8).t("mas"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.fondo(g, "camino-niebla", t, T0, Tfin, { oscuro: 0.3, z0: 1.1, z1: 1.16 });
  const u = su(tr(t, T0, T0 + 0.8)), w = su(tr(t, Tma - 0.3, Tma + 0.4));
  const s = p.el(g, t, 540, 1880, 1.2, { postura: "arrodillada", cara: k.expresion("llora", "esperanza", w), pose: k.poseFrente("cara en las manos", "mano al pecho", w), luz: w, semilla: 2 });
  m.manoLuz(g, s.hombros[1][0] + 30, s.hombros[1][1] - 60, 0.7, 2.6, u);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5, velo: 0.6 });
}
