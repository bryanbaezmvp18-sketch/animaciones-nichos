import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «tú conoces el corazón de una madre que sufre.» Barrido: la madre con la mano al pecho; delante, su corazón de luz
// con una grieta que la Virgen conoce.
export const desde = (vv) => vv.frase(4).t("tú");
export const entrada = "barrido";
const T0 = f(4).t("tú"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.fondo(g, "iglesia-interior", t, T0, Tfin, { z0: 1.1, z1: 1.18 });
  Q(g, t, M.MADRE, 540, 1950, 1.25, { cara: "triste", pose: "mano al pecho", semilla: 21 });
  const u = k.entra(tr(t, f(4).t("corazón") - 0.3, f(4).t("corazón") + 0.4));
  p.corazonLuz(g, 540, 700, 190 * u, { grieta: su(tr(t, f(4).t("sufre") - 0.3, f(4).t("sufre") + 0.3)), al: u });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
