import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «que nace de mi corazón.» Barrido: la madre con las manos al pecho; de su pecho se enciende un corazón de luz.
export const desde = (vv) => vv.frase(2).t("que");
export const entrada = "barrido";
const T0 = f(2).t("que"), Tc = f(2).t("corazón"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.fondo(g, "iglesia-interior", t, T0, Tfin, { z0: 1.1, z1: 1.18 });
  Q(g, t, M.MADRE, 540, 1950, 1.3, { cara: "paz", pose: "manos al pecho", semilla: 21 });
  const u = k.entra(tr(t, Tc - 0.4, Tc + 0.3));
  k.objeto(g, "corazon", 540, 760, 1.3 * u + 0.01, { t });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
