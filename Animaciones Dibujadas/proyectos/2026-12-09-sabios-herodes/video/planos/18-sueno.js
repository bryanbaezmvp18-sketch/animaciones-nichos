import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../herodes.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «En un sueño, Dios les advirtió que no regresaran con Herodes.» Destello: dentro de una nube de sueño un ángel de luz levanta la mano; aparece la corona de Herodes y se tacha con una gran X roja.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "destello";
const T0 = f(10).inicio, Tfin = f(11).inicio;
export function dibuja(g, t) {
  p.cieloNoche(g, t, { a: "#2a2860", b: "#0a0818" });
  const nb = ap(t, T0, T0 + 0.5);
  g.save(); g.globalAlpha = nb; g.fillStyle = "rgba(240,236,255,0.18)"; for (const [x, y, r] of [[540, 900, 480], [260, 1000, 260], [820, 1000, 260], [400, 640, 260], [700, 640, 260]]) { g.beginPath(); g.arc(x, y, r * nb, 0, Math.PI * 2); g.fill(); } g.restore();
  for (const [x, y] of [[160, 1550], [110, 1680]]) { g.fillStyle = "rgba(240,236,255,0.25)"; g.beginPath(); g.arc(x, y, 40, 0, Math.PI * 2); g.fill(); }
  const an = ap(t, f(10).t("dios") - 0.3, f(10).t("dios") + 0.2);
  k.brillo(g, 380, 900, 500, "255,240,200", 0.7 * an);
  g.save(); g.globalAlpha *= an; p.fig(g, t, p.ANGEL, 380, 1260, 0.7, { cara: "paz", pose: "mano extendida", alas: 0.7, habla: 0.5 }); g.restore();
  const co = ap(t, f(10).t("regresaran") - 0.2, f(10).t("regresaran") + 0.2), x = ap(t, f(10).t("herodes") - 0.1, f(10).t("herodes") + 0.2);
  p.corona(g, 760, 900, 1.0, 0, co);
  if (x > 0) { g.save(); g.strokeStyle = "#e03a3a"; g.lineWidth = 34; g.lineCap = "round"; g.beginPath(); g.moveTo(620, 760); g.lineTo(mz(620, 900, x), mz(760, 1040, x)); g.moveTo(900, 760); g.lineTo(mz(900, 620, x), mz(760, 1040, x)); g.stroke(); g.restore(); }
  k.particulas(g, t, { tipo: "nieve", n: 25, al: 0.4 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.5 });
}
