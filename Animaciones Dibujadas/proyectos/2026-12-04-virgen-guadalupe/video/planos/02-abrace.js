import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «deseando que alguien te abrace» Barrido a la calle con lluvia: solo, se abraza a sí mismo y mira a un lado y a otro.
export const desde = (vv) => vv.frase(1).t("deseando");
export const entrada = "barrido";
const T0 = f(1).t("deseando"), Tfin = f(1).t("y");
export function dibuja(g, t) {
  p.fondo(g, "calle-noche-lluvia", t, T0, Tfin, { z0: 1.08, z1: 1.16, oscuro: 0.2 });
  p.el(g, t, 540, 1860, 1.25, { cara: "triste", pose: "se abraza", giro: 0.3 * Math.sin((t - T0) * 2.5), semilla: 2 });
  p.lluvia(g, t, 1);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.7 });
}
