import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../herodes.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Se arrodillaron ante él y le ofrecieron…» Zoom: los tres sabios se arrodillan frente a María y el Niño.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "zoom";
const T0 = f(8).inicio, Tfin = f(8).t("oro");
export function dibuja(g, t) {
  p.fondo(g, "casa-humilde", t, T0, Tfin, { z0: 1.0, z1: 1.06, oscuro: 0.35 });
  k.brillo(g, 820, 1250, 600, "255,230,170", 0.6);
  p.fig(g, t, p.MARIA, 830, 1820, 0.95, { cara: "sonrie", pose: "sostiene", giro: -0.35, bebe: { cara: "sonrie" } });
  const ar = tr(t, T0, f(8).t("ante") + 0.2);
  for (let i = 0; i < 3; i++) p.fig(g, t, p.SABIOS[i], 140 + i * 190, 1870 - i * 10, 0.85 - i * 0.03, { postura: su(tr(ar, i * 0.15, i * 0.15 + 0.7)), cara: "paz", pose: "orando", giro: 0.45 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
