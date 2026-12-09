import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «y más hogares llenos de paz.» Barrido a la casa con luces, nevando: pasa una paloma y todo se llena de luz cálida.
export const desde = (vv) => vv.frase(10).t("y");
export const entrada = "barrido";
const T0 = f(10).t("y"), Tpa = f(10).t("paz"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  p.fondo(g, "casa-humilde", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  p.luces(g, t, 560, 1);
  const u = su(tr(t, Tpa - 0.5, Tpa + 0.3));
  k.brillo(g, 540, 1200, 800, "255,214,150", 0.5 * u);
  [[p.EL, 300, 2], [p.HIJA, 540, 19], [p.ELLA, 780, 17]].forEach(([P, x, s]) => Q(g, t, P, x, 1870, P === p.HIJA ? 0.8 : 0.95, { cara: "paz", pose: "manos al pecho", luz: u * 0.5, giro: (540 - x) / 1100, semilla: s }));
  p.paloma(g, t, mz(150, 900, (t - T0) / (Tfin - T0)), 800, 1.0, 1);
  p.nieve(g, t, 0.5, 40);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
