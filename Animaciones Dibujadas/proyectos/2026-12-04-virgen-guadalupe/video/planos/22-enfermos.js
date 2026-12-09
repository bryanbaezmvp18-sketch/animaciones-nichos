import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «acompaña a los enfermos y» Barrido al hospital: un abuelo enfermo, sentado; a su lado aparece suave la Virgen.
export const desde = (vv) => vv.frase(8).t("acompana");
export const entrada = "barrido";
const T0 = f(8).t("acompana"), Tfin = f(8).t("fortalece");
export function dibuja(g, t) {
  p.fondo(g, "hospital-pasillo", t, T0, Tfin, { oscuro: 0.2, z0: 1.05, z1: 1.12 });
  const u = su(tr(t, T0, T0 + 0.8));
  p.virgen(g, t, 720, 1700, 0.75, { al: 0.85 * u, cara: "sonrie" });
  Q(g, t, p.PAPA, 330, 1850, 1.0, { postura: "sentada", cara: k.expresion("cansada", "esperanza", u), pose: "manos al pecho", giro: 0.4, semilla: 4 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
