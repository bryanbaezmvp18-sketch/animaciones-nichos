import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../herodes.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Porque José recibiría una advertencia que cambiaría el destino de su familia…» Fundido: de noche, José duerme sentado junto a María y el Niño; un ángel de luz aparece y José despierta sorprendido.
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "fundido";
const T0 = f(12).inicio, Tfin = f(13).inicio;
export function dibuja(g, t) {
  p.fondo(g, "pesebre-belen", t, T0, Tfin, { z0: 1.05, z1: 1.15, oscuro: 0.55 });
  const an = ap(t, f(12).t("advertencia") - 0.4, f(12).t("advertencia") + 0.2), de = ap(t, f(12).t("advertencia"), f(12).t("cambiaria"));
  k.brillo(g, 820, 800, 700, "255,240,200", 0.7 * an);
  g.save(); g.globalAlpha *= an * 0.9; p.fig(g, t, p.ANGEL, 820, 1400, 0.85, { cara: "paz", pose: "mano extendida", giro: -0.3, alas: 0.8 }); g.restore();
  p.fig(g, t, p.JOSE, 420, 1830, 1.0, { postura: "sentada", silla: false, cara: de > 0.5 ? "sorpresa" : "cansada", pose: k.poseFrente("manos al pecho", "mano al pecho", de), giro: mz(0, 0.4, de) });
  p.fig(g, t, p.MARIA, 160, 1830, 0.85, { postura: "sentada", silla: false, cara: k.expresion("paz", "preocupada", ap(t, f(12).t("destino"), f(12).t("familia"))), pose: "sostiene", bebe: { cara: "paz" }, giro: 0.3 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
