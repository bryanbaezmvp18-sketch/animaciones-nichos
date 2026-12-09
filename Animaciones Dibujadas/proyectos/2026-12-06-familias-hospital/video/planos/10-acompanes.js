import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Hoy te pido que acompañes a cada persona hospitalizada.» Destello: Jesús, con la luz detrás, está junto al enfermo y
// le pone la mano en el hombro.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "destello";
const T0 = f(5).inicio, Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.fondo(g, "cuarto-hospital", t, T0, Tfin, { z0: 1.12, z1: 1.05 });
  const u = su(tr(t, T0, T0 + 0.8));
  k.rayosLuz(g, t, 360, -200, 0.1, 700, 1900, 0.6 * u);
  g.save(); g.globalAlpha *= u; Q(g, t, { tipo: "jesus" }, 340, 1860, 1.1, { cara: "sonrie", pose: "mano extendida", giro: 0.4, luz: 0.7, semilla: 2 }); g.restore();
  Q(g, t, M.BATA, 700, 1880, 1.0, { ...M.SILLA_RUEDAS, cara: k.expresion("cansada", "paz", u), pose: "abajo", semilla: 9 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
