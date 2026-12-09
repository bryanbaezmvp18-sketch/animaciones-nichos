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
// «…para siempre la alegría de mi corazón.» Barrido: unas manos de luz rodean la llama, la lluvia se detiene y la vela vuelve a
// brillar fuerte.
export const desde = (vv) => vv.frase(6).t("apaguen");
export const entrada = "barrido";
const T0 = f(6).t("apaguen"), Tale = f(6).t("alegria"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a2030", "#0a0810");
  const u = su(tr(t, T0 + 0.2, Tale));
  k.luzCalida(g, 540, 1300, 900, 0.7 * u);
  m.vela(g, t, 540, 1500, 3.0, 1, mz(0.4, 1.3, u));
  m.manoLuz(g, 330, 1250, 1.2, -1.2, u); m.manoLuz(g, 750, 1250, 1.2, 1.2, u);
  p.lluvia(g, t, 1 - u);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
