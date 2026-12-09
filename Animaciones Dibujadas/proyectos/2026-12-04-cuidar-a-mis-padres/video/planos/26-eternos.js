import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «momentos que hoy parecen eternos.» Destello a un recuerdo cálido: los tres a la mesa, riendo; la cámara se mueve muy
// despacio, como si el momento no se acabara.
export const desde = (vv) => vv.frase(10).t("momentos");
export const entrada = "destello";
const T0 = f(10).t("momentos"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  p.fondo(g, "comedor-noche", t, T0, Tfin, { z0: 1.06, z1: 1.12, tinte: "255,190,120", tinteAl: 0.25 });
  const ri = 0.5 + 0.5 * Math.sin(t * 6);
  Q(g, t, p.PAPA, 280, 1800, 0.95, { postura: "sentada", silla: false, cara: "ríe", habla: ri, pose: "brazos abiertos", giro: 0.4, semilla: 4 });
  Q(g, t, p.MAMI, 800, 1800, 0.92, { postura: "sentada", silla: false, cara: "ríe", pose: "manos al pecho", giro: -0.4, semilla: 5 });
  p.el(g, t, 540, 1830, 1.0, { postura: "sentada", silla: false, cara: "ríe", pose: "manos al pecho", semilla: 2 });
  p.mesa(g, 1600);
  p.platos(g, t, 1610);
  p.recuerdo(g, 0.6);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.6 });
}
