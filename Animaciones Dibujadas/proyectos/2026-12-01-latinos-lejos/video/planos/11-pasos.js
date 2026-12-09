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
// «Dios mío, cuida sus pasos,» Barrido al camino: cada paso que da se ilumina.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido";
const T0 = f(5).inicio, Tfin = f(5).t("bendice");
const xEn = (t) => mz(-40, 200, tr(t, T0, Tfin));
export function dibuja(g, t) {
  const x = xEn(t), c = { x: x + 120, y: pu.yCamino(x) - 300, z: 1.05 };
  pu.camino(g, t, c, 1, (g) => {
    for (let i = 0; i < 8; i++) { const ex = -40 + i * 40; if (ex > x) continue; const a = 1 - (x - ex) / 400; g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,214,150,${0.7 * Math.max(0, a)})`; g.beginPath(); g.ellipse(ex, pu.yCamino(ex) - 6, 26, 8, -0.07, 0, Math.PI * 2); g.fill(); g.restore(); }
    const P = k.andando((t - T0) * 6.5); k.persona(g, x, pu.yCamino(x) - k.alturaCadera(P) * 0.8, P, { esc: 0.8, t });
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55 });
}
