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
// «…pero confío en que puedo convertirme en alguien que vuelva a ser feliz.» Barrido al campo de flores al amanecer: camina
// hacia el sol, abre los brazos y lo rodean mariposas de luz.
export const desde = (vv) => vv.frase(9).t("pero");
export const entrada = "barrido";
const T0 = f(9).t("pero"), Tfel = f(9).t("feliz"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  p.fondo(g, "campo-flores", t, T0, Tfin, { z0: 1.12, z1: 1.04 });
  const u = su(tr(t, T0, Tfel));
  k.rayosLuz(g, t, 540, 700, 0, 900, 1600, 0.6 * u);
  p.el(g, t, 540, mz(1840, 1800, u), 1.05, { cara: k.expresion("esperanza", "ríe", u), pose: k.poseFrente("abajo", "brazos abiertos", su(tr(t, Tfel - 1.2, Tfel))), paso: (t - T0) * 3 * (1 - u), luz: u, semilla: 24 });
  p.mariposas(g, t, 540, 1100, su(tr(t, T0 + 0.6, Tfel)), 7);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
