import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «hoy no vengo a pedirte riquezas ni cosas materiales.» Barrido: llueven monedas de oro delante de él; él levanta la mano
// diciendo que no, y en «ni» el oro pierde el color y se apaga.
export const desde = (vv) => vv.frase(4).t("hoy");
export const entrada = "barrido";
const T0 = f(4).t("hoy"), Tri = f(4).t("riquezas"), Tni = f(4).t("ni"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.3, z0: 1.05, z1: 1.1 });
  const apaga = su(tr(t, Tni, Tni + 0.8));
  p.riquezas(g, t, Tri - 0.5, 640, 1800, 1 - 0.7 * apaga);
  p.regalo(g, 820, 1700, 1.6 * (1 - apaga));
  p.el(g, t, 300, 1860, 1.1, { cara: k.expresion("neutra", "paz", apaga), pose: k.poseFrente("abajo", "mano extendida", su(tr(t, Tri - 0.2, Tri + 0.3))), giro: 0.45, semilla: 2 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
