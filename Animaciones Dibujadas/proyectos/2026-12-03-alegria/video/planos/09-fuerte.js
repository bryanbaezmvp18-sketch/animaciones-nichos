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
// «…y cuántas veces he tenido que ser fuerte» Barrido: carga una caja pesada bajo la lluvia, firme, sin rendirse.
export const desde = (vv) => vv.frase(4).t("y");
export const entrada = "barrido";
const T0 = f(4).t("y"), Tfin = f(4).t("cuando");
export function dibuja(g, t) {
  p.fondo(g, "calle-noche-lluvia", t, T0, Tfin, { oscuro: 0.3, z0: 1.08, z1: 1.14 });
  const s = p.el(g, t, 540, 1830, 1.1, { cara: "enojada", pose: "carga", inclina: 0.06 * Math.sin(t * 2), semilla: 10 });
  const [mx, my] = medio(s);
  g.fillStyle = "#8a6038"; g.fillRect(mx - 130, my - 170, 260, 190); g.fillStyle = "#6a4428"; g.fillRect(mx - 130, my - 100, 260, 18);
  p.lluvia(g, t, 1.2);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
