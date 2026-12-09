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
// «Gracias por cada puerta que se abrió,» Barrido: una puerta se abre de par en par y la luz cálida lo baña.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "barrido";
const T0 = f(8).inicio, Tpue = f(8).t("puerta"), Tfin = f(8).t("personas");
export function dibuja(g, t) {
  p.oscuro(g, "#2a2030", "#0a0810");
  const ab = su(tr(t, Tpue - 0.3, Tpue + 0.7));
  k.brillo(g, 640, 1100, 700, "255,214,150", 0.7 * ab);
  p.puerta(g, 640, 1500, 380, 780, { abre: ab, luz: 0.3 + 0.7 * ab, t });
  g.fillStyle = "#1a1418"; g.fillRect(0, 1500, 1080, 420);
  g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,200,130,${0.35 * ab})`; g.beginPath(); g.moveTo(450, 1500); g.lineTo(830, 1500); g.lineTo(1080, 1920); g.lineTo(150, 1920); g.fill(); g.restore();
  p.el(g, t, mz(320, 420, ab), 1840, 1.05, { cara: k.expresion("sorpresa", "feliz", ab), pose: k.poseFrente("abajo", "brazos abiertos", ab), giro: 0.5, luz: ab, semilla: 17 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
