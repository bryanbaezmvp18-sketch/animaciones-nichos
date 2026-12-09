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
// «…todas las veces que pensaste que no podrías continuar…» Barrido a un recuerdo: de noche, bajo la lluvia, sentado en la
// calle con la cara entre las manos.
export const desde = (vv) => vv.frase(1).t("recuerdes");
export const entrada = "barrido";
const T0 = f(1).t("recuerdes"), Tfin = f(1).t("aun") - 0.18;
export function dibuja(g, t) {
  p.fondo(g, "calle-noche-lluvia", t, T0, Tfin, { oscuro: 0.35, z0: 1.05, z1: 1.14 });
  p.el(g, t, 540, 1800, 1.1, { postura: "sentada", silla: false, cara: "llora", pose: "cara en las manos", inclina: 0.08 * Math.sin(t * 1.5), semilla: 4 });
  p.lluvia(g, t, 1);
  g.save(); g.globalCompositeOperation = "color"; g.fillStyle = "rgba(90,110,160,0.35)"; g.fillRect(0, 0, 1080, 1920); g.restore();
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
