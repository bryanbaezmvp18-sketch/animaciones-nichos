import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const PA = p.PAPA, MA = p.MAMI;
// «…y recuperar tantos momentos que la distancia nos ha quitado.» Barrido al parque al atardecer: camina de la mano de su
// mamá, con su papá al lado; ríen.
export const desde = (vv) => vv.frase(11).t("recuperar") - 0.24;
export const entrada = "barrido";
const T0 = f(11).t("recuperar") - 0.24, Tfin = f(12).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12, y0: 1050, y1: 1050 });
  k.deLaMano(g, t, p.EL, MA, 420, 1830, 0.95, { paso: (t - T0) * 5, A: { cara: "ríe" }, B: { cara: "feliz" } });
  Q(g, t, PA, 860, 1840, 0.9, { cara: "ríe", pose: "con bastón", baston: true, giro: -0.3, paso: (t - T0) * 5 + 1, semilla: 4 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
