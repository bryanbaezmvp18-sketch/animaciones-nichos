import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
// «que el dinero no puede comprar.» Barrido: caen monedas de oro sobre la mesa; él levanta la mano diciendo que no y el
// oro se apaga.
export const desde = (vv) => vv.frase(2).t("que");
export const entrada = "barrido";
const T0 = f(2).t("que"), Tdi = f(2).t("dinero"), Tco = f(2).t("comprar"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.35, z0: 1.05, z1: 1.1 });
  const apaga = su(tr(t, Tco - 0.2, Tco + 0.5));
  p.riquezas(g, t, Tdi - 0.4, 650, 1800, 1 - 0.7 * apaga);
  p.el(g, t, 300, 1860, 1.1, { cara: k.expresion("neutra", "paz", apaga), pose: k.poseFrente("abajo", "mano extendida", su(tr(t, Tdi, Tdi + 0.4))), giro: 0.45, semilla: 2 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
