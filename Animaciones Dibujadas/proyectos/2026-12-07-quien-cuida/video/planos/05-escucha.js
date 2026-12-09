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
// «…que escucha los problemas de todos,» Barrido hacia abajo: en el sofá, su amiga llora y le cuenta sus problemas; ella le
// toma la mano y escucha.
export const desde = (vv) => vv.frase(2).t("escucha") - 0.08;
export const entrada = "barrido-abajo";
const T0 = f(2).t("escucha") - 0.08, Tfin = f(2).t("pero");
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.25, z0: 1.08, z1: 1.14 });
  Q(g, t, p.AMIGA, 680, 1800, 0.98, { postura: "sentada", silla: false, cara: "llora", habla: 0.6, pose: "seca lágrima", giro: -0.4, semilla: 8 });
  p.ella(g, t, 400, 1800, 1.0, { postura: "sentada", silla: false, cara: "preocupada", pose: { izq: [-80, 220], der: [180, 120] }, giro: 0.4, inclina: 0.06 * Math.sin(t * 2.5), semilla: 9 });
  [0, 1, 2].forEach((i) => p.globo(g, 700 + (i - 1) * 140, 1000 - i * 150, "", su(tr(t, T0 + 0.2 + i * 0.35, T0 + 0.4 + i * 0.35)), { garabato: true }));
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
