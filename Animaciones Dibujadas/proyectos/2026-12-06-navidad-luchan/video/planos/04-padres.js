import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «Hay padres preocupados porque no pueden comprar regalos,» Barrido a la cocina de día: él, con las cuentas sobre la
// mesa, se agarra la cabeza; su esposa le pone la mano en el hombro.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "barrido";
const T0 = f(2).inicio, Tfin = f(2).t("familias");
export function dibuja(g, t) {
  p.fondo(g, "cocina-dia", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  ella(g, t, 780, 1860, 1.0, { cara: "preocupada", pose: "mano extendida", giro: -0.5 });
  p.el(g, t, 420, 1820, 1.05, { postura: "sentada", silla: false, cara: "preocupada", pose: "cara en las manos", giro: 0.2, semilla: 2 });
  p.mesa(g, 1600);
  p.facturas(g, t, 440, 1590, 0.9);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
