import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../noche.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «…y despertar mañana con un corazón renovado.» Barrido vertical: amanece; se levanta con los brazos abiertos frente a la ventana llena de sol, y en su pecho brilla el corazón.
export const desde = (vv) => vv.frase(10).t("y");
export const entrada = "barrido-v";
const T0 = f(10).t("y"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-dia", t, T0, Tfin, { z0: 1.12, z1: 1.04 });
  k.rayosLuz(g, t, 900, -150, -0.2, 700, 1800, 0.7);
  const ab = su(tr(t, f(10).t("despertar"), f(10).t("manana") + 0.3));
  const s = p.el(g, t, 520, 1820, 1.15, { cara: k.expresion("paz", "feliz", ab), pose: k.poseFrente("abajo", "brazos abiertos", ab), semilla: 19 });
  const c = su(tr(t, f(10).t("renovado") - 0.2, f(10).t("renovado") + 0.3));
  p.corazonLuz(g, s.pecho[0], s.pecho[1] + 40, 100 * c, { al: c });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
