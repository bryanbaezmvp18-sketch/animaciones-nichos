import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «…bendice sus trabajos» Barrido a una cocina: cocina con esmero; un rayo de luz baja sobre él.
export const desde = (vv) => vv.frase(5).t("bendice");
export const entrada = "barrido";
const T0 = f(5).t("bendice"), Tfin = f(5).t("y");
export function dibuja(g, t) {
  p.fondo(g, "cocina-dia", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  k.rayosLuz(g, t, 540, -200, 0, 600, 1600, 0.7 * su(tr(t, T0, T0 + 0.5)));
  const s = p.el(g, t, 540, 1820, 1.05, { cara: "esperanza", pose: { izq: [-90, 170], der: [120, 150 - Math.max(0, Math.sin(t * 8)) * 40] }, luz: 0.7, semilla: 13 });
  g.fillStyle = "#3a3a44"; g.beginPath(); g.ellipse(s.manoDer[0] + 60, s.manoDer[1] + 10, 70, 18, 0, 0, Math.PI * 2); g.fill(); g.fillRect(s.manoDer[0] - 10, s.manoDer[1], 30, 10);
  for (let i = 0; i < 3; i++) { g.strokeStyle = "rgba(255,255,255,0.4)"; g.lineWidth = 5; g.beginPath(); g.moveTo(s.manoDer[0] + 40 + i * 20, s.manoDer[1] - 20); g.quadraticCurveTo(s.manoDer[0] + 20 + i * 20, s.manoDer[1] - 70 - 10 * Math.sin(t * 3 + i), s.manoDer[0] + 50 + i * 20, s.manoDer[1] - 120); g.stroke(); }
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
