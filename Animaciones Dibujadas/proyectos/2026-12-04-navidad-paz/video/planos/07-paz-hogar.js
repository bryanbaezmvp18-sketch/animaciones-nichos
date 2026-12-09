import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
// «Que esta Navidad no falte la paz en mi hogar.» Destello: su casa en Navidad, con luces y nieve; en «paz» una paloma
// cruza y la sala se llena de luz cálida, con la familia junto al árbol.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "destello";
const T0 = f(3).inicio, Tpa = f(3).t("paz"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  const u = su(tr(t, Tpa - 0.4, Tpa + 0.4));
  p.fondo(g, "casa-humilde", t, T0, Tfin, { z0: 1.1, z1: 1.04, oscuro: mz(0.35, 0.05, u) });
  p.luces(g, t, 560, 1);
  k.brillo(g, 540, 1300, 700, "255,214,150", 0.5 * u);
  p.arbol(g, t, 800, 1700, 0.9, 1);
  p.paloma(g, t, mz(-100, 1180, tr(t, T0, Tfin)), 700 + Math.sin(t * 3) * 20, 1.2);
  k.abrazoLado(g, t, { ...p.EL }, { ...p.ESPOSA }, 380, 1850, 0.95, { caraA: "paz", caraB: "paz", juntos: u, luz: u });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
