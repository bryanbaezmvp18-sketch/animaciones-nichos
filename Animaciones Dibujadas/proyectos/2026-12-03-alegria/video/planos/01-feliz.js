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
// «¿Recuerdas cuando eras feliz con tan poco…» Fotograma 0: de niño corre por el campo con su cometa, riendo (recuerdo en
// sepia).
export const desde = 0;
const T0 = 0, Tfin = f(1).t("sonreias") - 0.2;
export function dibuja(g, t) {
  p.fondo(g, "campo-flores", t, T0, Tfin, { z0: 1.1, z1: 1.16, x: 540 - t * 30 });
  velo(g, 0.5);
  const s = p.nino(g, t, 470, 1830, 1.15, { cara: "ríe", pose: { izq: [-140, 200], der: [140, -260] }, corre: true, paso: t * 5, semilla: 1 });
  p.cometa(g, t, 760, 620, 1.1, s.manoDer);
  p.sepia(g, 0.35);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
