import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…y enséñanos a vivir con amor y gratitud.» Fundido: caminan los cuatro de la mano por un campo de flores; corazones suben.
export const desde = (vv) => vv.frase(8).t("y");
export const entrada = "fundido";
const T0 = f(8).t("y"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.fondo(g, "campo-flores", t, T0, Tfin, { z0: 1.08, z1: 1.02 });
  k.deLaMano(g, t, { ...p.ESPOSO, cara: "feliz" }, { ...p.MAMI, cara: "feliz" }, 540, 1800, 0.95, { paso: t * 4 });
  p.quien(g, t, p.NINO, 180, 1840, 0.7, { cara: "feliz", pose: "de la mano der", paso: t * 4, semilla: 91 });
  p.quien(g, t, p.NINA, 900, 1840, 0.65, { cara: "feliz", pose: "de la mano izq", paso: t * 4, semilla: 92 });
  p.corazonesSuben(g, t, 540, 1100, tr(t, f(8).t("amor") - 0.2, Tfin + 0.5));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
