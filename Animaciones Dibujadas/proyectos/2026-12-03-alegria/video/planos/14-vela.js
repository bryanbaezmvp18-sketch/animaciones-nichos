import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
const velo = (g, al = 0.7) => { const vg = g.createLinearGradient(0, 0, 0, 640); vg.addColorStop(0, `rgba(16,12,24,${al})`); vg.addColorStop(1, "rgba(16,12,24,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 640); };
// «Dios mío, no permitas que las dificultades apaguen…» Destello: la llama de una vela (la alegría de su corazón) tiembla en el
// viento y la lluvia.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "destello";
const T0 = f(6).inicio, Tapa = f(6).t("apaguen");
export function dibuja(g, t) {
  p.oscuro(g, "#1a1626", "#06060a");
  const tiembla = 0.35 + 0.4 * Math.abs(Math.sin(t * 9)) * (1 - 0.6 * su(tr(t, Tapa - 0.6, Tapa)));
  zoomEn(g, 540, 1200, mz(1.0, 1.1, su(tr(t, T0, Tapa))), () => m.vela(g, t, 540, 1500, 3.0, 1, tiembla));
  p.lluvia(g, t, 1.2);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.3 });
}
