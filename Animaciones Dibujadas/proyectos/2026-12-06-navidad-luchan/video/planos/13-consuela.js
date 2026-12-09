import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «Consuela a quienes pasarán estas fiestas» Barrido a la parada del autobús de día: un joven con su maleta, solo; una
// mano de luz se posa sobre su hombro.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "barrido";
const T0 = f(6).inicio, Tfin = f(6).t("lejos");
export function dibuja(g, t) {
  p.fondo(g, "parada-autobus", t, T0, Tfin, { z0: 1.05, z1: 1.1 });
  const u = su(tr(t, T0 + 0.3, T0 + 1.2));
  Q(g, t, p.JOVEN, 520, 1860, 1.1, { cara: k.expresion("triste", "paz", u), pose: "abajo", semilla: 45 });
  p.maleta(g, 790, 1860, 1.0);
  m.manoLuz(g, 640, 1060, 1.0, 0, u);
  p.nieve(g, t, 0.4, 30);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
