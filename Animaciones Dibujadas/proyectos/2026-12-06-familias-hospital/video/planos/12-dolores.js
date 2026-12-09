import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «calma sus dolores y llena sus corazones de esperanza.» Barrido: una mano de luz se posa sobre el enfermo, su cara se
// calma y delante se enciende un corazón.
export const desde = (vv) => vv.frase(6).t("calma");
export const entrada = "barrido";
const T0 = f(6).t("calma"), Tc = f(6).t("corazones"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.fondo(g, "cuarto-hospital", t, T0, Tfin, { z0: 1.1, z1: 1.18 });
  const u = su(tr(t, T0, T0 + 0.8)), c = k.entra(tr(t, Tc - 0.3, Tc + 0.4));
  Q(g, t, M.BATA, 540, 1880, 1.15, { ...M.SILLA_RUEDAS, cara: k.expresion("cansada", "sonrie", u), pose: "manos al pecho", luz: 0.5 * u, semilla: 9 });
  m.manoLuz(g, 620, 820, 1.0, 0, u * (1 - c));
  k.objeto(g, "corazon", 540, 760, 1.2 * c + 0.01, { t });
  p.corazonesSuben(g, t, 540, 900, c);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
