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
// «Hoy pongo en tus manos mis tristezas, mis miedos» Barrido: de rodillas, levanta una caja oscura (Tristezas, Miedos) hacia
// unas manos de luz que bajan del cielo.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "barrido";
const T0 = f(10).inicio, Tman = f(10).t("manos"), Tfin = f(10).t("y");
export function dibuja(g, t) {
  p.fondo(g, "iglesia-amanecer", t, T0, Tfin, { oscuro: 0.25, z0: 1.05, z1: 1.12, y0: 1080, y1: 1080 });
  const u = su(tr(t, T0, Tman + 0.3));
  k.rayosLuz(g, t, 540, -200, 0, 700, 1700, 0.6 * u);
  const s = p.el(g, t, 540, 1840, 1.1, { postura: "arrodillada", cara: "ora arriba", pose: k.poseFrente("orando", "manos al cielo", u), semilla: 25 });
  const [mx, my] = medio(s);
  p.cajaTriste(g, t, mx, my - 30, 0.9, 0);
  m.manoLuz(g, mx - 130, my - 260, 0.9, -2.6, u); m.manoLuz(g, mx + 130, my - 260, 0.9, 2.6, u);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
