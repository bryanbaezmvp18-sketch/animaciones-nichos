import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Que donde haya tristeza, pueda llevar una palabra de consuelo.» Fundido: una abuelita llora sola en una banca; ella llega, la abraza y la abuelita sonríe.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "fundido";
const T0 = f(5).inicio, Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.1, z1: 1.04 });
  const j = ap(t, f(5).t("llevar") - 0.2, f(5).t("consuelo"));
  p.abrazoLado(g, t, p.MAMI, p.ABUELA, mz(380, 540, j), 1800, 1.05, { caraA: "paz", caraB: j > 0.6 ? "sonrie" : "llora", juntos: j, luz: 0.3 * j });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
