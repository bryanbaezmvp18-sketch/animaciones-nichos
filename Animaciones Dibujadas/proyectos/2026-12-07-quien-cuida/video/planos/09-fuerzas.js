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
// «Dios mío, renueva sus fuerzas,» Destello: sentada, agotada; una espiral de luz dorada la envuelve y se endereza.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "destello";
const T0 = f(4).inicio, Tren = f(4).t("renueva"), Tfin = f(4).t("llena");
export function dibuja(g, t) {
  p.oscuro(g, "#2a2236", "#0a0810");
  const u = su(tr(t, Tren - 0.2, Tfin));
  k.luzCalida(g, 540, 1300, 900, 0.7 * u);
  for (let i = 0; i < 40; i++) { const a = i * 0.6 + t * 3, r = 300 - (i % 10) * 20, y = 1850 - ((i * 37 + t * 400) % 1100); k.brillo(g, 540 + Math.cos(a) * r, y, 14, "255,214,150", u * 0.8); }
  p.ella(g, t, 540, 1800, 1.1, { postura: "sentada", silla: false, cara: k.expresion("cansada", "paz", u), pose: k.poseFrente("abajo", "manos al pecho", u), inclina: mz(0.2, 0, u), luz: u, semilla: 13 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
