import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Virgencita de Guadalupe, acompáñalos» Destello: la Virgen arriba, grande, y su manto cubre a los hijos a sus pies.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "destello";
const T0 = f(11).inicio, Tfin = f(11).t("hoy");
export function dibuja(g, t) {
  p.fondo(g, "cielo-nubes", t, T0, Tfin, { z0: 1.08, z1: 1.02 });
  p.virgen(g, t, 540, 1300, 0.8, {});
  const u = su(tr(t, f(11).t("acompáñalos") - 0.3, f(11).t("acompáñalos") + 0.5));
  p.mantoArco(g, t, 540, 1700, 460, u);
  Q(g, t, M.HIJO, 420, 1900, 0.7, { cara: "paz", pose: "orando", semilla: 9 });
  Q(g, t, { tipo: "joven-chica", ropa: M.NINA.ropa }, 660, 1900, 0.66, { cara: "paz", pose: "orando", semilla: 12 });
  M.veloArriba(g, 0.35);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
