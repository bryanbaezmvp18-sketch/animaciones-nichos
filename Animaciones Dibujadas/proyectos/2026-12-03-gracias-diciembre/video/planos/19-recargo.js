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
// «…y por las fuerzas que encontré cuando más las necesitaba.» Barrido: de rodillas, una mano de luz lo levanta y la batería
// de sus fuerzas se llena hasta el verde.
export const desde = (vv) => vv.frase(8).t("y");
export const entrada = "barrido";
const T0 = f(8).t("y"), Tfue = f(8).t("fuerzas"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a2236", "#0a0810");
  const u = su(tr(t, Tfue - 0.3, Tfin - 0.4));
  k.rayosLuz(g, t, 540, -200, 0, 700, 1700, 0.6 * u);
  p.bateria(g, 540, 760, 1.3, mz(0.06, 1, u));
  const s = p.el(g, t, 540, 1840, 1.1, { postura: "arrodillada", cara: k.expresion("cansada", "feliz", u), pose: k.poseFrente("abajo", "manos al cielo", u), luz: u, semilla: 19 });
  m.manoLuz(g, s.manoDer[0] + 40, s.manoDer[1] - 70, 0.8, Math.PI, u);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
