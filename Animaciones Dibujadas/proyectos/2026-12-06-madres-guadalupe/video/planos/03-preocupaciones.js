import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «sus preocupaciones por ellos nunca terminaron.» Barrido: la madre con el celular en la mano; a su alrededor giran
// sus preocupaciones.
export const desde = (vv) => vv.frase(1).t("preocupaciones") - 0.15;
export const entrada = "barrido";
const T0 = f(1).t("preocupaciones") - 0.15, Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-dia", t, T0, Tfin, { z0: 1.1, z1: 1.2, x: 600 });
  const u = su(tr(t, T0 + 0.2, T0 + 1.0));
  const s = Q(g, t, M.MADRE, 540, 1900, 1.2, { cara: "preocupada", pose: "sostiene", semilla: 21 });
  if (s) k.objeto(g, "celular", 540, (s.manoIzq?.[1] ?? 1250) + 40, 0.45, { t });
  p.nubesPreocupacion(g, t, 540, 760, u, ["¿Ya comió?", "¿Está bien?", "Su salud", "Su trabajo"]);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
