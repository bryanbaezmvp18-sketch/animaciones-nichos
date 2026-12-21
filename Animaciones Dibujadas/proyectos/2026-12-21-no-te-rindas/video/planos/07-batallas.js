import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as al from "../alegria.js";
import * as vo from "../volver.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
const piedras = (g, x, y, s, a = 1) => { if (a <= 0.003) return; g.save(); g.globalAlpha *= a; p.piedra(g, x - 70 * s, y, 70 * s, 0.2); p.piedra(g, x + 70 * s, y + 10 * s, 64 * s, -0.3); p.piedra(g, x, y - 90 * s, 72 * s, 0.5); g.restore(); };
// «Tú conoces sus batallas,» Destello al camino de niebla: ella sube cansada cargando unas piedras enormes.
export const desde = (vv) => vv.frase(5).t("conoces");
export const entrada = "destello";
const T0 = f(5).t("conoces"), Tfin = f(5).t("sus", 2);
export function dibuja(g, t) {
  p.fondo(g, "camino-niebla", t, T0, Tfin, { z0: 1.04, z1: 1.12, y0: 1000, y1: 950 });
  const X = 540, S = 1880, E = 1.05;
  ella(g, t, X, S, E, { cara: "cansada", pose: "orando alto", paso: (t - T0) * 2.5 });
  piedras(g, X, p.caraY(p.ELLA, S, E) - 170 + Math.sin(t * 5) * 6, 1.15);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4, velo: 0.9 });
}
