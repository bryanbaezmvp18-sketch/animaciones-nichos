import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Señor, gracias por» Destello a la iglesia al amanecer: él, con la mano en el pecho, levanta la vista al cielo y sonríe.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "destello";
const T0 = f(2).inicio, Tgr = f(2).t("gracias"), Tfin = f(2).t("permitirme");
export function dibuja(g, t) {
  p.fondo(g, "iglesia-amanecer", t, T0, Tfin, { z0: 1.12, z1: 1.05 });
  const u = su(tr(t, T0, Tgr + 0.3));
  k.rayosLuz(g, t, 540, -200, 0, 700, 1900, 0.55 * u);
  p.elCara(g, t, 540, 1050, 1.8, { cara: k.expresion("ora", "esperanza", u), pose: "mano al pecho", luz: u, semilla: 2 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
