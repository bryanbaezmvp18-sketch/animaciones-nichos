import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
// «Enséñanos a pedir perdón,» Barrido: él se acerca a su hermano con la mano extendida; el hermano sonríe y la toma.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "barrido";
const T0 = f(6).inicio, Tpe = f(6).t("perdon"), Tfin = f(6).t("escuchar") - 0.06;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.06, z1: 1.12 });
  p.arbol(g, t, 540, 1500, 0.7, 1);
  const u = su(tr(t, T0, Tpe + 0.2));
  p.el(g, t, mz(220, 360, u), 1860, 1.05, { cara: k.expresion("triste", "sonrie", su(tr(t, Tpe, Tfin))), pose: "mano extendida", giro: 0.5, semilla: 2 });
  Q(g, t, p.HERMANO, 760, 1860, 1.05, { cara: k.expresion("neutra", "sonrie", su(tr(t, Tpe, Tfin))), pose: k.poseFrente("abajo", "mano extendida", u), giro: -0.5, semilla: 24 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
