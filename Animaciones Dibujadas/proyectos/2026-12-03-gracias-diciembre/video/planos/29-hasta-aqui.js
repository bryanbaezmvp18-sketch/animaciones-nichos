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
// «Gracias, Señor, por traerme hasta aquí.» Zoom: en lo alto del camino mira atrás todo lo recorrido y levanta las manos al
// cielo; el calendario de diciembre brilla.
export const desde = (vv) => vv.frase(13).inicio;
export const entrada = "zoom";
const T0 = f(13).inicio, Tfin = f(14).inicio;
export function dibuja(g, t) {
  p.fondo(g, "iglesia-amanecer", t, T0, Tfin, { z0: 1.12, z1: 1.04, y0: 1080, y1: 1080 });
  const u = su(tr(t, T0, T0 + 0.9));
  k.rayosLuz(g, t, 540, -200, 0, 800, 1700, 0.6 * u);
  p.el(g, t, 540, 1830, 1.05, { cara: k.expresion("paz", "ora arriba", u), pose: k.poseFrente("manos al pecho", "manos al cielo", u), luz: u, semilla: 33 });
  p.confeti(g, t, 0, 0, 1080, 1920, 0.5 * u, T0);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
