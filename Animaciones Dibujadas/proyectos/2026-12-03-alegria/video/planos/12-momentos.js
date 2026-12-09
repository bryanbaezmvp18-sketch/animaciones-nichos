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
// «…que disfrutaba los pequeños momentos» Barrido a un recuerdo en el parque: de niño hace burbujas de jabón y las persigue.
export const desde = (vv) => vv.frase(5).t("disfrutaba") - 0.08;
export const entrada = "barrido";
const T0 = f(5).t("disfrutaba") - 0.08, Tfin = f(5).t("y");
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12, y0: 1050, y1: 1050 });
  const s = p.nino(g, t, 420, 1830, 1.15, { cara: "ríe", pose: { izq: [-140, 200], der: [80, -200] }, semilla: 14 });
  p.burbujas(g, t, s.manoDer[0] + 40, s.manoDer[1], tr(t, T0, Tfin + 0.5), 18);
  p.sepia(g, 0.3);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
