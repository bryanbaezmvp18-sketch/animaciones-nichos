import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «y cuántas noches he perdido el sueño preocupándome por ellos.» Barrido al cuarto con la lámpara: la madre, desvelada,
// mira el celular; el reloj corre.
export const desde = (vv) => vv.frase(4).t("y");
export const entrada = "barrido";
const T0 = f(4).t("y"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-dia", t, T0, Tfin, { z0: 1.02, z1: 1.25 });
  k.objeto(g, "reloj", 820, 560, 0.85, { t, rapido: 10 });
  k.objeto(g, "lampara", 960, 1760, 0.9, { t });
  const s = Q(g, t, M.MADRE, 500, 1880, 1.15, { cara: "cansada", pose: "sostiene", semilla: 21 });
  if (s) k.objeto(g, "celular", (s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2 + 40, 0.45, { t });
  p.nubesPreocupacion(g, t, 500, 760, su(tr(t, T0 + 0.3, T0 + 1.2)), ["¿Llegó bien?", "¿Ya comió?", "¿Dónde está?"]);
  M.tardeCalida(g, 1);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.3 });
}
