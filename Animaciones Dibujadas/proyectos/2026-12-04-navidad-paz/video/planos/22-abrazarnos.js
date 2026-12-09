import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
// «sino aquella donde todavía podemos abrazarnos con sinceridad.» Destello: los dos hermanos se abrazan junto al árbol;
// la familia los mira feliz; cae nieve en la ventana.
export const desde = (vv) => vv.frase(10).t("sino");
export const entrada = "destello";
const T0 = f(10).t("sino"), Tab = f(10).t("abrazarnos"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.06, z1: 1.12 });
  p.luces(g, t, 600, 1);
  p.arbol(g, t, 860, 1580, 0.7, 1);
  Q(g, t, p.MAMI, 140, 1820, 0.8, { cara: "llora", pose: "manos al pecho", giro: 0.4, semilla: 5 });
  k.abrazoLado(g, t, { ...p.EL }, { ...p.HERMANO }, 520, 1860, 1.05, { caraA: "llora", caraB: "paz", juntos: su(tr(t, Tab - 0.6, Tab + 0.2)), luz: 0.5 });
  p.nieve(g, t, 0.4, 40);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.6 });
}
