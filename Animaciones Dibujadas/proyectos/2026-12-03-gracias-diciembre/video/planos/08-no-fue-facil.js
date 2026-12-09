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
// «Tú sabes que no fue fácil.» Destello: sube por el camino en la niebla, cansado, contra el viento.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "destello";
const T0 = f(4).inicio, Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.fondo(g, "camino-niebla", t, T0, Tfin, { oscuro: 0.35, z0: 1.1, z1: 1.16 });
  velo(g);
  p.el(g, t, 540, 1830, 1.05, { cara: "cansada", pose: "se abraza", inclina: 0.18, paso: (t - T0) * 2.2, semilla: 8 });
  const az = k.azar(5); g.save(); g.strokeStyle = "rgba(230,230,240,0.35)"; g.lineWidth = 4; g.lineCap = "round"; for (let i = 0; i < 14; i++) { const y = 300 + az() * 1400, x = ((az() * 1400 - t * 900) % 1400 + 1400) % 1400 - 200; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 160, y - 10); g.stroke(); } g.restore();
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
