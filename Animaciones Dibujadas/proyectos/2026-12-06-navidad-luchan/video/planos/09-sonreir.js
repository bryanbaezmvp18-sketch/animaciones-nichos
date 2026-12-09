import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «Que en cada hogar haya un motivo para sonreír,» Destello a una casa humilde con luces: la niña abre un regalito y
// ríe; sus papás sonríen.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "destello";
const T0 = f(4).inicio, Tso = f(4).t("sonreir"), Tfin = f(4).t("aunque");
export function dibuja(g, t) {
  p.fondo(g, "casa-humilde", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  p.luces(g, t, 560, 1);
  const u = su(tr(t, Tso - 0.6, Tso));
  p.el(g, t, 220, 1860, 0.95, { cara: "sonrie", pose: "manos al pecho", giro: 0.4, semilla: 2 });
  ella(g, t, 860, 1860, 0.95, { cara: "sonrie", pose: "manos al pecho", giro: -0.4 });
  Q(g, t, p.HIJA, 540, 1880, 0.85, { cara: k.expresion("sorpresa", "ríe", u), pose: k.poseFrente("sostiene", "brazos abiertos", u), semilla: 19 });
  if (u < 1) { g.save(); g.globalAlpha = 1 - u; p.regalo(g, 540, 1560, 1.0, 0); g.restore(); }
  p.confeti(g, t, 200, 900, 680, 700, u, Tso - 0.2);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
