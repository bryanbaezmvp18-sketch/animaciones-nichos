import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «Y aunque nadie haya reconocido tu esfuerzo, recuerda algo…» Zoom: trabaja hasta tarde en su mesa; la gente pasa por
// detrás sin mirarla.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "zoom";
const T0 = f(8).inicio, Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#24202a", "#06060a");
  zoomEn(g, 540, 1250, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    p.gentePasa(g, t, 1450, 0.55);
    k.luzCalida(g, 820, 1180, 700, 0.9);
    p.ella(g, t, 520, 1030, 1.35, { postura: "sentada", silla: false, cara: "cansada", pose: { izq: [-60, 200], der: [60 + Math.sin(t * 9) * 12, 200] }, semilla: 10 });
    g.fillStyle = "#4a2e1e"; g.fillRect(-100, 1400, 1280, 40); g.fillStyle = "#2a1a10"; g.fillRect(-100, 1440, 1280, 600);
    g.fillStyle = "#2a1c14"; g.fillRect(830, 1180, 14, 220); g.fillStyle = "#e8c48a"; g.beginPath(); g.moveTo(760, 1180); g.lineTo(900, 1180); g.lineTo(860, 1100); g.lineTo(800, 1100); g.closePath(); g.fill();
    g.fillStyle = "#efe6d6"; g.fillRect(380, 1384, 280, 16);
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
