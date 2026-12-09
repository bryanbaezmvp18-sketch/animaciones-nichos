import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «que ninguna madre sienta que está sola en su dolor.» Barrido: la madre, sola, con la cara entre las manos; la Virgen
// aparece a su lado y la cubre con su manto.
export const desde = (vv) => vv.frase(10).t("que");
export const entrada = "barrido";
const T0 = f(10).t("que"), Ts = f(10).t("sola"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-dia", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = su(tr(t, Ts - 0.3, Ts + 0.6));
  p.virgen(g, t, 780, 1820, 0.85, { al: u, giro: -0.3, pose: "mano extendida" });
  p.mantoArco(g, t, 400, 1450, 380, u);
  Q(g, t, M.MADRE, 400, 1880, 1.05, { postura: "cara en las manos", silla: true, cara: "llora", semilla: 21 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
