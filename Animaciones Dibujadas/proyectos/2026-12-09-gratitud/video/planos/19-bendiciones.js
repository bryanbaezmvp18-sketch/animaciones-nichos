import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «A veces, las bendiciones más grandes son aquellas que» Fundido: al atardecer, su mamá (la abuela) abraza a sus nietos; una luz dorada los rodea.
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "fundido";
const T0 = f(12).inicio, Tfin = f(12).t("dinero") - 0.2;
export function dibuja(g, t) {
  p.fondo(g, "playa-atardecer", t, T0, Tfin, { z0: 1.1, z1: 1.04 });
  const l = ap(t, f(12).t("bendiciones") - 0.2, f(12).t("grandes"));
  k.brillo(g, 540, 1300, 800, "255,214,150", 0.6 * l);
  p.quien(g, t, p.NINO, 330, 1840, 0.8, { cara: "feliz", pose: "brazos abiertos", giro: 0.3, semilla: 191 });
  p.quien(g, t, p.ABUELA, 540, 1820, 1.0, { cara: "feliz", pose: "brazos abiertos", semilla: 19 });
  p.quien(g, t, p.NINA, 750, 1840, 0.75, { cara: "feliz", pose: "brazos abiertos", giro: -0.3, semilla: 192 });
  p.corazonesSuben(g, t, 540, 1150, tr(t, f(12).t("grandes"), Tfin + 0.5));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
