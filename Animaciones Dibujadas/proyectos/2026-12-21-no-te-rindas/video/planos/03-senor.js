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
// «Señor, hoy pongo» Destello a la iglesia al amanecer: él, de rodillas, ora mirando arriba; bajan rayos de luz.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "destello";
const T0 = f(4).inicio, Tfin = f(4).t("tus");
export function dibuja(g, t) {
  p.fondo(g, "iglesia-amanecer", t, T0, Tfin, { z0: 1.14, z1: 1.04 });
  const u = su(tr(t, T0, T0 + 0.8));
  k.rayosLuz(g, t, 540, -200, 0, 800, 1900, 0.6 * u);
  p.el(g, t, 540, 1880, 1.15, { postura: "arrodillada", cara: "ora arriba", pose: "orando", luz: u * 0.6, semilla: 2 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
