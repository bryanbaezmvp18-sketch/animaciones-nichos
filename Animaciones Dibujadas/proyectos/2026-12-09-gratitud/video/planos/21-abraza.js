import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Valora tu vida, abraza a quienes amas» Fundido: en la puerta de casa, ella abraza fuerte a su mamá.
export const desde = (vv) => vv.frase(13).inicio;
export const entrada = "fundido";
const T0 = f(13).inicio, Tfin = f(13).t("y");
export function dibuja(g, t) {
  p.fondo(g, "comedor-dia", t, T0, Tfin, { z0: 1.12, z1: 1.04 });
  const j = ap(t, f(13).t("abraza") - 0.3, f(13).t("abraza") + 0.3);
  p.abrazoLado(g, t, p.MAMI, p.ABUELA, 540, 1800, 1.1, { caraA: j > 0.5 ? "paz" : "sonrie", caraB: "feliz", juntos: j, luz: 0.4 });
  p.corazonesSuben(g, t, 540, 1000, tr(t, f(13).t("amas"), Tfin + 0.6));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
