import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
// «Que en nuestra casa no falten la salud,» Barrido a la sala: su hija baila junto al árbol; sus abuelos aplauden sanos y
// felices.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "barrido";
const T0 = f(8).inicio, Tfin = f(8).t("el");
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  p.arbol(g, t, 540, 1550, 0.75, 1);
  Q(g, t, p.PAPA, 220, 1850, 0.95, { cara: "ríe", pose: "manos al pecho", giro: 0.4, semilla: 4 });
  Q(g, t, p.MAMI, 860, 1850, 0.92, { cara: "ríe", pose: "manos al pecho", giro: -0.4, semilla: 5 });
  Q(g, t, p.HIJA, 540 + Math.sin(t * 4) * 60, 1880, 0.95, { cara: "ríe", pose: "manos al cielo", giro: Math.sin(t * 4) * 0.5, semilla: 19 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
