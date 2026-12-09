import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Hoy quiero hablar contigo,» Barrido a la capilla: él se arrodilla frente a una vela encendida.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "barrido";
const T0 = f(2).inicio, Tfin = f(2).t("virgencita");
export function dibuja(g, t) {
  p.fondo(g, "capilla-vitral", t, T0, Tfin, { z0: 1.05, z1: 1.12, oscuro: 0.3 });
  p.el(g, t, 420, 1860, 1.1, { postura: "arrodillada", cara: "ora", pose: "orando", giro: 0.4, semilla: 2 });
  m.vela(g, t, 800, 1780, 1.2, 0.8, 1);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
