import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «te pido que intercedas ante tu Hijo Jesús por sus vidas.» Destello: la Virgen le pide a Jesús; Jesús la escucha con la
// luz detrás.
export const desde = (vv) => vv.frase(5).t("te");
export const entrada = "destello";
const T0 = f(5).t("te"), Tj = f(5).t("Jesús"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.fondo(g, "cielo-nubes", t, T0, Tfin, { z0: 1.05, z1: 1.1 });
  const uj = su(tr(t, Tj - 0.6, Tj + 0.3));
  k.rayosLuz(g, t, 760, -200, 0, 700, 1900, 0.5 * uj);
  p.virgen(g, t, 300, 1820, 0.85, { giro: 0.4, pose: "orando" });
  g.save(); g.globalAlpha *= 0.3 + 0.7 * uj; Q(g, t, { tipo: "jesus" }, 790, 1800, 1.0, { cara: "paz", pose: "mano extendida", giro: -0.35, luz: 0.6, semilla: 2 }); g.restore();
  M.veloArriba(g, 0.35);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
