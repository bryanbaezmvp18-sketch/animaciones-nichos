import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «algo especial por todos ellos.» Barrido al parque nevado de día: todos los de antes, juntos; brilla la estrella de
// Belén sobre ellos.
export const desde = (vv) => vv.frase(3).t("algo");
export const entrada = "barrido";
const T0 = f(3).t("algo"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.1 });
  const u = su(tr(t, T0, T0 + 1));
  p.estrellaBelen(g, t, 540, 600, 1.2, u);
  k.rayosLuz(g, t, 540, 600, 0, 800, 1500, 0.4 * u);
  [[p.EL, 150, 2], [p.ESPOSA, 340, 17], [p.MAMI, 540, 5], [p.ABUELA2, 740, 44], [p.JOVEN, 930, 45]].forEach(([P, x, s]) => Q(g, t, P, x, 1870, 0.82, { cara: k.expresion("triste", "esperanza", u), pose: "manos al pecho", luz: u * 0.6, giro: (540 - x) / 1100, semilla: s }));
  p.nieve(g, t, 0.5, 40);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
