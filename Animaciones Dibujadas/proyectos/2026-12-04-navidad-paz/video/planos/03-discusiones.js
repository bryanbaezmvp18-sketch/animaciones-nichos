import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
// «sin discusiones,» Barrido a la sala: él y su hermano discuten, enojados, junto al árbol.
export const desde = (vv) => vv.frase(1).t("sin");
export const entrada = "barrido";
const T0 = f(1).t("sin"), Tfin = f(1).t("lagrimas") - 0.24;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.4, z0: 1.05, z1: 1.12 });
  p.arbol(g, t, 540, 1500, 0.8, 0.6);
  p.el(g, t, 290, 1860, 1.05, { cara: "enojada", habla: 1, pose: "señala", giro: 0.5, semilla: 2 });
  Q(g, t, p.HERMANO, 790, 1860, 1.05, { cara: "enojada", habla: 0.8, pose: "en la cintura", giro: -0.5, semilla: 24 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
