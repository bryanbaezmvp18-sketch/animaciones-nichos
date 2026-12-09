import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «que nunca les falte el amor de Dios.» Destello al amanecer: Jesús, con la luz detrás, pone la mano sobre el hijo.
export const desde = (vv) => vv.frase(7).t("que");
export const entrada = "destello";
const T0 = f(7).t("que"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.08, z1: 1.02 });
  const u = su(tr(t, T0, T0 + 0.8));
  k.rayosLuz(g, t, 540, -200, 0, 900, 1900, 0.6 * u);
  Q(g, t, { tipo: "jesus" }, 340, 1860, 1.1, { cara: "sonrie", pose: "mano extendida", giro: 0.4, luz: 0.7, semilla: 2 });
  Q(g, t, M.HIJO, 720, 1880, 1.05, { cara: k.expresion("triste", "paz", u), pose: "manos al pecho", giro: -0.3, semilla: 9 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
