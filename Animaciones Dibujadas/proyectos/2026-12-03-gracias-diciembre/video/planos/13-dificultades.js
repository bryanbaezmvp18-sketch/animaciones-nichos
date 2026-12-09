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
// «…enfrenté dificultades» Barrido: camina bajo la lluvia fuerte por la calle de noche, sin rendirse.
export const desde = (vv) => vv.frase(6).t("enfrente");
export const entrada = "barrido";
const T0 = f(6).t("enfrente"), Tfin = f(6).t("oraciones");
export function dibuja(g, t) {
  p.fondo(g, "calle-noche-lluvia", t, T0, Tfin, { oscuro: 0.3, z0: 1.05, z1: 1.12, x: 540 - (t - T0) * 40 });
  p.el(g, t, 540, 1830, 1.05, { cara: "enojada", pose: "se abraza", inclina: 0.15, paso: (t - T0) * 4, semilla: 13 });
  p.lluvia(g, t, 1.3);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
