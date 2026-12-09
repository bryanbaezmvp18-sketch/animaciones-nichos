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
// «Tú conoces su cansancio» Fundido: de madrugada, en la cocina, termina de lavar los platos; el reloj marca las 2 y se apoya,
// agotada.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "fundido";
const T0 = f(3).inicio, Tfin = f(3).t("lagrimas");
export function dibuja(g, t) {
  p.fondo(g, "cocina-dia", t, T0, Tfin, { oscuro: 0.55, tinte: "80,100,170", tinteAl: 0.4, z0: 1.1, z1: 1.15 });
  p.reloj(g, 2 / 12 + (t - T0) * 0.01, 820, 560, 110, 2);
  p.ella(g, t, 540, 1840, 1.08, { cara: "cansada", pose: { izq: [-150, 180], der: [150, 180] }, inclina: 0.18 + 0.03 * Math.sin(t * 1.5), semilla: 11 });
  g.fillStyle = "#5a6070"; g.fillRect(-100, 1500, 1280, 40); g.fillStyle = "#3a3f4c"; g.fillRect(-100, 1540, 1280, 500);
  g.fillStyle = "#e8eef4"; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(250 + (i % 2) * 20, 1490 - i * 16, 80, 14, 0, 0, Math.PI * 2); g.fill(); }
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
