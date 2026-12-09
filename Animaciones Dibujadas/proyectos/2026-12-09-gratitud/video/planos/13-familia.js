import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Señor, cuida de mi familia, protege nuestro hogar» Zoom: la familia frente a su casita; una cúpula de luz baja y los cubre.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "zoom";
const T0 = f(8).inicio, Tfin = f(8).t("y");
export function dibuja(g, t) {
  p.fondo(g, "casa-humilde", t, T0, Tfin, { z0: 1.04, z1: 1.12 });
  p.dorado(g, 0.15);
  p.quien(g, t, p.ESPOSO, 330, 1800, 1.0, { cara: "sonrie", pose: "de la mano der", giro: 0.25, semilla: 81 });
  p.mami(g, t, 560, 1800, 0.95, { cara: "sonrie", pose: "de la mano izq", giro: -0.1, semilla: 13 });
  p.quien(g, t, p.NINO, 750, 1820, 0.75, { cara: "feliz", pose: "saluda", semilla: 82 });
  p.quien(g, t, p.NINA, 890, 1820, 0.7, { cara: "feliz", pose: "manos al pecho", semilla: 83 });
  p.cupula(g, t, 600, 1830, 600, ap(t, f(8).t("cuida"), f(8).t("hogar")));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
