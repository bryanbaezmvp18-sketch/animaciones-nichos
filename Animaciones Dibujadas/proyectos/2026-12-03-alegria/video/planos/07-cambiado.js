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
// «Tú sabes cuánto he cambiado,» Barrido: aparecen uno junto al otro el niño, el joven y el hombre que es hoy.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "barrido";
const T0 = f(4).inicio, Tfin = f(4).t("cuantas");
export function dibuja(g, t) {
  p.oscuro(g, "#2a2236", "#0a0810");
  k.luzCalida(g, 540, 1500, 900, 0.5);
  const a = (i) => su(tr(t, T0 + i * 0.35, T0 + i * 0.35 + 0.35));
  g.save(); g.globalAlpha = a(0); p.nino(g, t, 230, 1800, 0.95, { cara: "ríe", pose: "saluda", semilla: 7 }); g.restore();
  g.save(); g.globalAlpha = a(1); Q(g, t, p.JOVEN, 520, 1800, 0.95, { cara: "sonrie", pose: "abajo", semilla: 8 }); g.restore();
  g.save(); g.globalAlpha = a(2); p.el(g, t, 820, 1800, 1.0, { cara: "cansada", pose: "abajo", semilla: 9 }); g.restore();
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
