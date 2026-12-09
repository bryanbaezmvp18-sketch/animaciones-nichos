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
// «Tú conoces sus sacrificios,» Barrido a la obra bajo el sol: carga ladrillos al hombro, sudando.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "barrido";
const T0 = f(4).inicio, Tsac = f(4).t("sacrificios"), Tfin = f(4).t("lagrimas") - 0.08;
export function dibuja(g, t) {
  zoomEn(g, 540, 1300, mz(1.0, 1.08, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tsac, 0.03), () => {
    p.obra(g, t);
    const s = p.el(g, t, 540, 1800, 1.15, { cara: { enojo: 0.4, cierra: 0.4, triste: 0.3 }, pose: { izq: [-60, -110], der: [60, -110] }, inclina: 0.06, paso: (t - T0) * 4, braceo: false, semilla: 9 });
    g.fillStyle = "#a0603a"; for (let i = 0; i < 3; i++) { g.fillRect(s.cabeza[0] - 90, s.cabeza[1] - 130 - i * 34, 180, 30); }
    for (let i = 0; i < 3; i++) { const u = ((t * 1.2 + i * 0.33) % 1); g.fillStyle = `rgba(200,230,255,${0.8 * (1 - u)})`; g.beginPath(); g.ellipse(s.cabeza[0] + 40 + i * 10, s.cabeza[1] - 20 + u * 80, 6, 9, 0, 0, Math.PI * 2); g.fill(); }
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
