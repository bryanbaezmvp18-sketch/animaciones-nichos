import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../navidad.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…anunció a María que tendría un hijo,» Fundido: en su casa humilde, María se sorprende ante la luz del ángel y se lleva la mano al pecho.
export const desde = (vv) => vv.frase(2).t("anuncio");
export const entrada = "fundido";
const T0 = f(2).t("anuncio"), Tfin = f(2).t("y");
export function dibuja(g, t) {
  p.fondo(g, "casa-humilde", t, T0, Tfin, { z0: 1.08, z1: 1.16, oscuro: 0.3 });
  const l = ap(t, T0, T0 + 0.6);
  k.brillo(g, 120, 900, 700, "255,240,200", 0.7 * l); k.rayosLuz(g, t, -100, 500, -0.6, 500, 1500, 0.5 * l);
  if (l > 0.01) { g.save(); g.globalAlpha *= 0.85 * l; p.fig(g, t, p.ANGEL, 170, 1780, 0.95, { cara: "sonrie", pose: "mano extendida", giro: 0.4, alas: 0.6 }); g.restore(); }
  p.fig(g, t, p.MARIA, 680, 1800, 1.15, { cara: k.expresion("sorpresa", "paz", ap(t, f(2).t("hijo") - 0.3, f(2).t("hijo") + 0.2)), pose: k.poseFrente("mano al pecho", "manos al pecho", ap(t, f(2).t("tendria"), f(2).t("hijo"))), giro: -0.35 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
