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
// «…momentos en los que sentí que mis fuerzas se acababan.» Barrido: de rodillas, agotado; la batería de sus fuerzas se vacía
// hasta el rojo.
export const desde = (vv) => vv.frase(5).t("momentos");
export const entrada = "barrido";
const T0 = f(5).t("momentos"), Tfue = f(5).t("fuerzas"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a2236", "#0a0810");
  const n = mz(0.6, 0.06, su(tr(t, T0, Tfin - 0.2)));
  const roja = n < 0.25 ? 0.6 + 0.4 * Math.sin(t * 14) : 1;
  p.bateria(g, 540, 820, 1.3, n, roja);
  p.el(g, t, 540, 1840, 1.1, { postura: "arrodillada", cara: "cansada", pose: "abajo", inclina: mz(0, 0.2, su(tr(t, Tfue, Tfin))), semilla: 11 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
