import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «a perdonar y a valorar lo que tenemos.» Destello a la sala: dos hermanos distanciados se dan la mano y se abrazan.
export const desde = (vv) => vv.frase(8).t("perdonar") - 0.06;
export const entrada = "destello";
const T0 = f(8).t("perdonar") - 0.06, Tva = f(8).t("valorar"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  p.luces(g, t, 600, 1);
  const u = su(tr(t, Tva - 0.4, Tva + 0.2));
  if (u < 1) { g.save(); g.globalAlpha = 1 - u; p.el(g, t, 360, 1860, 1.05, { cara: "sonrie", pose: "mano extendida", giro: 0.5, semilla: 2 }); Q(g, t, p.HERMANO, 720, 1860, 1.05, { cara: "sonrie", pose: "mano extendida", giro: -0.5, semilla: 41 }); g.restore(); }
  if (u > 0) { g.save(); g.globalAlpha = u; k.abrazoLado(g, t, { ...p.EL }, { ...p.HERMANO }, 540, 1860, 1.05, { caraA: "feliz", caraB: "feliz", juntos: 1, luz: 0.4 }); g.restore(); }
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
