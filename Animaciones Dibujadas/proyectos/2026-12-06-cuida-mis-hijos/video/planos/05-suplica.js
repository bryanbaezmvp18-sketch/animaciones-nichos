import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «hoy vengo ante ti con una súplica» Barrido a la capilla: la madre, de rodillas, con sus velas encendidas, ora.
export const desde = (vv) => vv.frase(2).t("hoy");
export const entrada = "barrido";
const T0 = f(2).t("hoy"), Tfin = f(2).t("que");
export function dibuja(g, t) {
  p.fondo(g, "capilla-vitral", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  k.rayosLuz(g, t, 540, -200, 0, 800, 1900, 0.5);
  Q(g, t, M.MADRE, 540, 1860, 1.15, { postura: "orando arriba", cara: "ora arriba", pose: "orando", luz: 0.5, semilla: 21 });
  k.objeto(g, "velas", 860, 1900, 0.8, { t });
  k.objeto(g, "velas", 220, 1900, 0.7, { t: t + 2 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
