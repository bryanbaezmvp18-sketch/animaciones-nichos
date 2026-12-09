import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «familias separadas por la distancia y» Barrido a la sala: la mamá habla por videollamada con su hijo que está lejos.
export const desde = (vv) => vv.frase(2).t("familias");
export const entrada = "barrido";
const T0 = f(2).t("familias"), Tfin = f(2).t("corazones");
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.08, z1: 1.14 });
  p.luces(g, t, 600, 1);
  Q(g, t, p.MAMI, 330, 1850, 1.1, { cara: "triste", pose: "sostiene", giro: 0.4, semilla: 5 });
  p.celularGrande(g, t, 760, 1150, 0.3, "llamada", 0, "Mi hijo");
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
