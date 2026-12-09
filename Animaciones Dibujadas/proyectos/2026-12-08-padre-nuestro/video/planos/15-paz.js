import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../padre.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «…paz cuando mi corazón esté inquieto» Fundido: un corazón grande, agrietado y temblando, se calma y sus grietas se cierran con luz.
export const desde = (vv) => vv.frase(9).t("paz");
export const entrada = "fundido";
const T0 = f(9).t("paz"), Tfin = f(9).t("y");
export function dibuja(g, t) {
  p.oscuro(g, "#3a2436", "#0c0810");
  const calma = su(tr(t, f(9).t("corazon"), f(9).t("inquieto") + 0.3));
  const tiembla = (1 - calma) * Math.sin(t * 40) * 8;
  p.corazonLuz(g, 540 + tiembla, 1150, 300 * (1 + 0.03 * Math.sin(t * 3)), { grieta: 1 - calma });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
