import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../herodes.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…porque mientras unos celebraban su llegada,» Zoom: la Sagrada Familia con los pastores, felices; suben corazones y notas de alegría.
export const desde = (vv) => vv.frase(1).t("porque");
export const entrada = "zoom";
const T0 = f(1).t("porque"), Tfin = f(1).t("un");
export function dibuja(g, t) {
  p.fondo(g, "pesebre-belen", t, T0, Tfin, { z0: 1.05, z1: 1.14, oscuro: 0.3 });
  k.brillo(g, 540, 1250, 800, "255,226,150", 0.55);
  p.fig(g, t, p.PASTOR, 150, 1860, 0.85, { cara: "feliz", pose: "manos al cielo", giro: 0.4, semilla: 9 });
  p.fig(g, t, p.JOSE, 380, 1840, 0.95, { cara: "sonrie", pose: "manos al pecho", giro: 0.3 });
  p.fig(g, t, p.MARIA, 660, 1840, 1.0, { cara: "feliz", pose: "sostiene", giro: -0.2, bebe: { cara: "sonrie" } });
  p.fig(g, t, p.PASTOR, 930, 1860, 0.85, { cara: "ríe", pose: "brazos abiertos", giro: -0.4 });
  p.notas(g, t, 540, 900, tr(t, T0, Tfin), { n: 12, radio: 420 });
  p.corazonesSuben(g, t, 540, 1150, tr(t, f(1).t("celebraban") - 0.3, Tfin + 0.6));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
