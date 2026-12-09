import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…y agradece cada nueva oportunidad.» Barrido vertical: al amanecer, en un campo de flores, abre los brazos al sol que sale.
export const desde = (vv) => vv.frase(13).t("y");
export const entrada = "barrido-v";
const T0 = f(13).t("y"), Tfin = f(14).inicio;
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.12, z1: 1.04, y0: 1040, y1: 960 });
  const sol = ap(t, T0, f(13).t("oportunidad"));
  k.brillo(g, 540, 900, 900, "255,214,150", 0.3 + 0.5 * sol); k.rayosLuz(g, t, 540, 850, Math.PI, 900, 1200, 0.5 * sol);
  p.mami(g, t, 540, 1840, 1.05, { cara: "feliz", pose: k.poseFrente("manos al pecho", "brazos abiertos", ap(t, f(13).t("agradece") - 0.2, f(13).t("nueva"))), semilla: 22 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
