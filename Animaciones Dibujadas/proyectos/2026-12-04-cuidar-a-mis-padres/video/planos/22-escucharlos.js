import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Que nunca me falte tiempo para escucharlos,» Barrido al comedor: su papá cuenta una historia moviendo las manos, él lo
// escucha sonriendo con la barbilla en la mano; su mamá ríe.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "barrido";
const T0 = f(9).inicio, Tfin = f(9).t("abrazarlos") - 0.1;
export function dibuja(g, t) {
  p.fondo(g, "comedor-noche", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const gesto = 0.5 + 0.5 * Math.sin(t * 3);
  Q(g, t, p.PAPA, 300, 1800, 0.95, { postura: "sentada", silla: false, cara: "feliz", habla: 1, pose: k.poseFrente("brazos abiertos", "manos al pecho", gesto), giro: 0.4, semilla: 4 });
  Q(g, t, p.MAMI, 800, 1800, 0.92, { postura: "sentada", silla: false, cara: "ríe", pose: "manos al pecho", giro: -0.4, semilla: 5 });
  p.el(g, t, 560, 1830, 1.0, { postura: "sentada", silla: false, cara: "sonrie", pose: "come", giro: 0, semilla: 2 });
  p.mesa(g, 1600);
  p.platos(g, t, 1610);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
