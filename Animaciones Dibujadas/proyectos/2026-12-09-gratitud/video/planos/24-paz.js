import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…y llene tu corazón de paz.» Fundido: una paloma blanca vuela sobre el campo al atardecer y deja un corazón de luz.
export const desde = (vv) => vv.frase(14).t("y");
export const entrada = "fundido";
const T0 = f(14).t("y"), Tfin = f(15).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.04, z1: 1.1 });
  const w = u(t);
  k.objeto(g, "paloma", mz(-150, 620, su(w)), mz(900, 760, su(w)) + Math.sin(t * 7) * 12, 2.0);
  const c = ap(t, f(14).t("corazon") - 0.1, f(14).t("paz") + 0.2);
  p.corazonLuz(g, 540, 1250, 170 * c, { al: c });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
