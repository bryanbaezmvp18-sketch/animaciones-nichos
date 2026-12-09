import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const velo = (g, al = 0.7) => { const vg = g.createLinearGradient(0, 0, 0, 640); vg.addColorStop(0, `rgba(16,12,24,${al})`); vg.addColorStop(1, "rgba(16,12,24,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 640); };
// «…noches de preocupación» Barrido: sentado en la cama a medianoche, preocupado; el reloj avanza.
export const desde = (vv) => vv.frase(5).t("noches");
export const entrada = "barrido";
const T0 = f(5).t("noches"), Tfin = f(5).t("momentos");
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-noche", t, T0, Tfin, { oscuro: 0.4, z0: 1.08, z1: 1.14 });
  p.reloj(g, (t - T0) * 30 + 0.2, 820, 560, 120, 3);
  p.el(g, t, 480, 1790, 1.08, { postura: "sentada", silla: false, cara: "preocupada", pose: "cara en las manos", semilla: 10 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
