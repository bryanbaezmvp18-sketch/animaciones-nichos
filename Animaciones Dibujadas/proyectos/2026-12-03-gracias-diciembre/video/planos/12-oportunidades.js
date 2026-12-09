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
// «Perdí oportunidades,» Destello: una puerta iluminada se cierra delante de él.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "destello";
const T0 = f(6).inicio, Tfin = f(6).t("enfrente");
export function dibuja(g, t) {
  p.oscuro(g, "#2a2030", "#0a0810");
  const cierra = su(tr(t, T0 + 0.2, T0 + 1.2));
  p.puerta(g, 640, 1500, 380, 780, { abre: 1 - cierra, luz: 1 - cierra * 0.85, t });
  g.fillStyle = "#1a1418"; g.fillRect(0, 1500, 1080, 420);
  p.el(g, t, 330, 1840, 1.05, { cara: k.expresion("esperanza", "triste", cierra), pose: k.poseFrente("mano extendida", "abajo", cierra), giro: 0.5, semilla: 12 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
