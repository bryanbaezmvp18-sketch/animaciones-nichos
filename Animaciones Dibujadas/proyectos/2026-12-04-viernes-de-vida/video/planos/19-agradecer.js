import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «pero tengo mucho que agradecer.» Destello al comedor: la cena con su familia, todos riendo.
export const desde = (vv) => vv.frase(8).t("pero");
export const entrada = "destello";
const T0 = f(8).t("pero"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.fondo(g, "comedor-noche", t, T0, Tfin, { z0: 1.06, z1: 1.12, tinte: "255,190,120", tinteAl: 0.2 });
  Q(g, t, p.ESPOSA, 280, 1800, 0.95, { postura: "sentada", silla: false, cara: "ríe", pose: "manos al pecho", giro: 0.4, semilla: 17 });
  Q(g, t, p.HIJA, 800, 1800, 0.85, { postura: "sentada", silla: false, cara: "ríe", pose: "brazos abiertos", giro: -0.4, semilla: 19 });
  p.el(g, t, 540, 1830, 1.0, { postura: "sentada", silla: false, cara: "ríe", pose: "manos al pecho", habla: 0.5 + 0.5 * Math.sin(t * 6), semilla: 2 });
  p.mesa(g, 1600);
  p.platos(g, t, 1610);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
