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
// «Que las preocupaciones no me roben la paz,» Destello: sentado en calma en la montaña; las nubes oscuras de preocupaciones
// chocan contra una cúpula de luz y se alejan.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "destello";
const T0 = f(8).inicio, Tpaz = f(8).t("paz"), Tfin = f(8).t("ni");
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { oscuro: 0.2, z0: 1.08, z1: 1.14 });
  const u = su(tr(t, Tpaz - 0.5, Tfin));
  p.el(g, t, 540, 1800, 1.0, { postura: "sentada", silla: false, cara: k.expresion("preocupada", "paz", u), pose: "manos al pecho", luz: u, semilla: 21 });
  p.cupula(g, t, 540, 1800, 420, su(tr(t, T0 + 0.3, Tpaz)));
  p.nubesPreocupacion(g, t, 540, 1150, 1, ["Deudas", "Trabajo", "Miedo"], u);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
