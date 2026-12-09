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
// «Devuélveme la esperanza, Señor,» Barrido: de pie en la cima al amanecer, la luz baja sobre él y levanta las manos al cielo.
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "barrido";
const T0 = f(12).inicio, Tesp = f(12).t("esperanza"), Tfin = f(12).t("y");
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.12, z1: 1.05 });
  const u = su(tr(t, T0, Tesp + 0.3));
  k.rayosLuz(g, t, 540, -200, 0, 800, 1700, 0.7 * u);
  p.el(g, t, 540, 1830, 1.05, { cara: k.expresion("esperanza", "ora arriba", u), pose: k.poseFrente("manos al pecho", "manos al cielo", u), luz: u, semilla: 31 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
