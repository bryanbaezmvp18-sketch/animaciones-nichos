import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «acompaña a mi familia» Barrido al campo: su familia camina de la mano; detrás, el resplandor de la Virgen los cuida.
export const desde = (vv) => vv.frase(12).t("acompana");
export const entrada = "barrido";
const T0 = f(12).t("acompana"), Tfin = f(12).t("todos") - 0.06;
export function dibuja(g, t) {
  p.fondo(g, "campo-flores", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  p.virgen(g, t, 540, 1450, 0.6, { al: 0.75, cara: "sonrie" });
  const a = t - T0;
  k.deLaMano(g, t, { ...p.EL, cara: "sonrie", esc: 1.0 }, { ...p.ESPOSA, cara: "feliz", esc: 0.95 }, 420, 1860, 1.0, { paso: a * 4, sep: 300 });
  Q(g, t, p.HIJA, 820, 1880, 0.85, { cara: "ríe", pose: "saluda", giro: -0.3, paso: a * 4, semilla: 19 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
