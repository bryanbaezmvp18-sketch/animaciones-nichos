import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «están sentadas en una silla de hospital,» Barrido al pasillo del hospital: la madre, sentada, espera con las manos
// juntas.
export const desde = (vv) => vv.frase(1).t("sentadas") - 0.3;
export const entrada = "barrido";
const T0 = f(1).t("sentadas") - 0.3, Tfin = f(1).t("esperando");
export function dibuja(g, t) {
  p.fondo(g, "hospital-pasillo", t, T0, Tfin, { z0: 1.05, z1: 1.14 });
  Q(g, t, M.MADRE, 540, 1880, 1.15, { postura: "sentada", cara: "preocupada", pose: "manos al pecho", semilla: 21 });
  k.objeto(g, "taza", 820, 1880, 0.7, { t });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
