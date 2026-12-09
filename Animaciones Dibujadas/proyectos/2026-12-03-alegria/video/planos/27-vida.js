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
// «…y disfrutar de esta vida que me has regalado.» Barrido a la playa al atardecer: corre con su hija de la mano y su esposa,
// riendo.
export const desde = (vv) => vv.frase(11).t("disfrutar");
export const entrada = "barrido";
const T0 = f(11).t("disfrutar"), Tfin = f(12).inicio;
export function dibuja(g, t) {
  p.fondo(g, "playa-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12, x: 540 + (t - T0) * 25 });
  k.deLaMano(g, t, p.EL, p.HIJA, 420, 1840, 1.0, { paso: (t - T0) * 5, A: { cara: "ríe" }, B: { cara: "ríe" } });
  Q(g, t, p.ESPOSA, 820, 1840, 0.95, { cara: "ríe", pose: "brazos abiertos", giro: -0.3, paso: (t - T0) * 5 + 1, semilla: 30 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
