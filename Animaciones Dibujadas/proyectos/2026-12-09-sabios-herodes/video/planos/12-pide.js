import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../herodes.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…Herodes les pidió que encontraran al niño y regresaran a informarle dónde estaba.» Barrido: Herodes sonríe a los sabios y señala el camino… pero su sombra en la pared muestra una garra.
export const desde = (vv) => vv.frase(6).t("pidio");
export const entrada = "barrido";
const T0 = f(6).t("pidio"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.salaTrono(g, t, { rojo: 0.2 });
  const ga = ap(t, f(6).t("informarle") - 0.2, f(6).t("donde"));
  p.sombraRey(g, t, 760, 1450, 1.5, 0.3 + 0.7 * ga);
  p.trono(g, 760, 1700, 0.95);
  p.fig(g, t, p.HERODES, 760, 1700, 0.95, { postura: "sentada", silla: false, cara: "sonrie", pose: k.poseFrente("abajo", "señala", ap(t, f(6).t("encontraran") - 0.2, f(6).t("nino"))), giro: -0.35, habla: 0.6 });
  for (let i = 0; i < 3; i++) p.fig(g, t, p.SABIOS[i], 140 + i * 150, 1860, 0.8, { cara: "neutra", pose: "manos al pecho", giro: 0.45 });
  const n = ap(t, f(6).t("nino") - 0.2, f(6).t("nino") + 0.3);
  if (n > 0) { g.save(); g.globalAlpha = n * (1 - ga * 0.6); g.fillStyle = "rgba(255,240,210,0.9)"; g.beginPath(); g.arc(380, 900, 170, 0, Math.PI * 2); g.fill(); k.bebe(g, t, 380, 900, 1.6, { cara: "paz" }); g.restore(); }
  p.velo(g);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
