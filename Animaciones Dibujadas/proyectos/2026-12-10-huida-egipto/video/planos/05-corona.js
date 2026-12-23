import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…y temía que algún día amenazara su poder.» Zoom: la corona de Herodes, enorme, sobre un cojín rojo; con «amenazara» se le abre una grieta.
export const desde = (vv) => vv.frase(3).t("temia");
export const entrada = "zoom";
const T0 = f(3).t("temia"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  p.salaTrono(g, t, { rojo: 0.4, antorchas: 1 });
  g.fillStyle = "#6a0e1e"; g.beginPath(); g.ellipse(540, 1200, 300, 90, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = "#e8b84a"; g.beginPath(); g.arc(250, 1200, 20, 0, Math.PI * 2); g.arc(830, 1200, 20, 0, Math.PI * 2); g.fill();
  const tb = Math.sin(t * 25) * 4 * ap(t, f(3).t("amenazara"), Tfin);
  k.brillo(g, 540, 1000, 350, "255,200,90", 0.5);
  p.zoomEn(g, 540, 1050, mz(1.0, 1.15, u(t)), () => p.coronaRota(g, 540 + tb, 1050, 2.0, ap(t, f(3).t("amenazara") - 0.1, f(3).t("poder") + 0.2)));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
