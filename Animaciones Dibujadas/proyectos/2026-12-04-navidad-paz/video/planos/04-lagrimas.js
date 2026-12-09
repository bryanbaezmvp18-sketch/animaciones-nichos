import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
// «sin lágrimas y sin rencores.» Barrido: su mamá llora sentada junto al árbol; detrás, sus dos hijos se dan la espalda.
export const desde = (vv) => vv.frase(1).t("lagrimas") - 0.24;
export const entrada = "barrido";
const T0 = f(1).t("lagrimas") - 0.24, Tre = f(1).t("rencores"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.45, z0: 1.08, z1: 1.14 });
  const u = su(tr(t, Tre - 0.3, Tre + 0.4));
  p.el(g, t, mz(380, 250, u), 1700, 0.8, { cara: "enojada", pose: "en la cintura", giro: mz(0.5, -0.6, u), semilla: 2 });
  Q(g, t, p.HERMANO, mz(700, 830, u), 1700, 0.8, { cara: "enojada", pose: "en la cintura", giro: mz(-0.5, 0.6, u), semilla: 24 });
  Q(g, t, p.MAMI, 540, 1880, 1.1, { postura: "sentada", cara: "llora", pose: "seca lágrima", semilla: 5 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
