import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../herodes.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Allí preguntaron por el recién nacido rey de los judíos.» Fundido: en una calle de Jerusalén, un sabio pregunta a la gente; un gran signo de pregunta dorado sale y gira con una corona pequeñita.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "fundido";
const T0 = f(4).inicio, Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.calleBelen(g, t, 0);
  p.fig(g, t, p.SABIOS[1], 360, 1840, 0.95, { cara: "sonrie", pose: "mano extendida", habla: 0.8, giro: 0.35 });
  p.fig(g, t, p.SABIOS[0], 150, 1860, 0.85, { cara: "paz", pose: "manos al pecho", giro: 0.4 });
  p.fig(g, t, { tipo: "hombre", ropa: { chaqueta: "#8a6a4a", chaqueta2: "#5e4630", claro: "#a8896a" } }, 820, 1850, 0.9, { cara: k.expresion("neutra", "sorpresa", ap(t, f(4).t("rey") - 0.2, f(4).t("rey"))), pose: "abajo", giro: -0.35 });
  const q = ap(t, f(4).t("preguntaron") - 0.1, f(4).t("preguntaron") + 0.4);
  g.save(); g.translate(560, 900 - Math.sin(t * 2) * 20); g.rotate(Math.sin(t * 1.5) * 0.12); g.scale(q, q); g.font = "900 340px Figtree"; g.textAlign = "center"; g.fillStyle = "#f2c050"; g.shadowColor = "rgba(255,200,80,0.8)"; g.shadowBlur = 40; g.fillText("?", 0, 120); g.restore();
  p.corona(g, 560, 650 - Math.sin(t * 2) * 20, 0.5, Math.sin(t * 3) * 0.2, ap(t, f(4).t("rey") - 0.2, f(4).t("rey") + 0.2));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
