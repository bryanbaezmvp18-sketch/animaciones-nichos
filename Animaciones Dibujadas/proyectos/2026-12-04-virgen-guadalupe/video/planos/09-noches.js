import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «mis noches de tristeza y» Barrido al cuarto de noche: acostado en la cama, mira el techo sin poder dormir.
export const desde = (vv) => vv.frase(3).t("noches");
export const entrada = "barrido";
const T0 = f(3).t("noches"), Tfin = f(3).t("esas");
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-noche", t, T0, Tfin, { oscuro: 0.4, tinte: "80,100,170", tinteAl: 0.4, z0: 1.1, z1: 1.16 });
  p.reloj(g, t, 820, 760, 110, 1);
  p.el(g, t, 480, 1840, 1.1, { postura: "sentada", silla: false, cara: "triste", pose: "se abraza", giro: 0.2, semilla: 2 });
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.5 });
}
