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
// «…todos los días.» Barrido hacia abajo: un domingo por la mañana, descansa junto a la ventana con los ojos cerrados y un café.
export const desde = (vv) => vv.frase(5).t("todos");
export const entrada = "barrido-abajo";
const T0 = f(5).t("todos"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.fondo(g, "cocina-dia", t, T0, Tfin, { z0: 1.08, z1: 1.14 });
  k.rayosLuz(g, t, 800, -200, 0, 600, 1600, 0.6);
  p.ella(g, t, 540, 1700, 1.05, { postura: "sentada", silla: false, cara: "paz", pose: "manos al pecho", inclina: 0.05 * Math.sin(t * 1.2), semilla: 20 });
  g.fillStyle = "#6a3e22"; g.fillRect(-100, 1580, 1280, 36); g.fillStyle = "#3a2214"; g.fillRect(-100, 1616, 1280, 500);
  g.fillStyle = "#f6f0e2"; g.fillRect(700, 1500, 70, 80); g.strokeStyle = "rgba(255,255,255,0.45)"; g.lineWidth = 5; g.beginPath(); g.moveTo(735, 1490); g.quadraticCurveTo(755, 1440, 730, 1400); g.stroke();
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
