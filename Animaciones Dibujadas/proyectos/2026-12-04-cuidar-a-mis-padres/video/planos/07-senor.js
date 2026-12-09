import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Señor, hoy quiero pedirte algo» Barrido hacia arriba a la capilla: él de rodillas, ora mirando al cielo; la luz del
// vitral baja sobre él.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "barrido-v";
const T0 = f(3).inicio, Tfin = f(3).t("desde");
export function dibuja(g, t) {
  p.fondo(g, "capilla-vitral", t, T0, Tfin, { z0: 1.12, z1: 1.04, oscuro: 0.15 });
  const u = su(tr(t, T0, T0 + 1));
  k.rayosLuz(g, t, 540, -100, 0, 600, 1800, 0.55 * u);
  p.el(g, t, 540, 1850, 1.15, { postura: "arrodillada", cara: k.expresion("ora", "ora arriba", u), pose: "orando alto", luz: u, semilla: 2 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
