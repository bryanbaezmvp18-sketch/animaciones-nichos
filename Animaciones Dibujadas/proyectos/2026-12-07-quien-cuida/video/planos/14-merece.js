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
// «Y que también merece recibir el amor» Destello: en el parque, todos los que ella ayudó le mandan corazones de luz que llegan
// a su pecho.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "destello";
const T0 = f(6).inicio, Tamo = f(6).t("amor"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12, y0: 1050, y1: 1050 });
  Q(g, t, p.VECINA, 160, 1840, 0.8, { cara: "feliz", pose: "mano extendida", giro: 0.4, semilla: 21 });
  Q(g, t, p.AMIGA, 330, 1860, 0.85, { cara: "feliz", pose: "mano extendida", giro: 0.4, semilla: 22 });
  Q(g, t, p.AMIGO, 760, 1860, 0.88, { cara: "feliz", pose: "mano extendida", giro: -0.4, semilla: 23 });
  Q(g, t, p.NINA, 920, 1850, 0.78, { cara: "feliz", pose: "mano extendida", giro: -0.4, semilla: 24 });
  const u = su(tr(t, T0 + 0.3, Tamo + 0.3));
  const s = p.ella(g, t, 545, 1800, 1.0, { cara: k.expresion("sorpresa", "feliz", u), pose: k.poseFrente("abajo", "manos al pecho", u), luz: u, semilla: 25 });
  p.corazonesViajan(g, t, [[220, 1250], [380, 1230], [720, 1230], [880, 1280]], [s.pecho[0], s.pecho[1]], tr(t, T0 + 0.2, Tamo + 0.4), 30);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
