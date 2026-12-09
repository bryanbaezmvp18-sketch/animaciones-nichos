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
// «…y que no vivía pensando en tantos problemas.» Barrido al presente: en su escritorio, de noche, las cuentas se amontonan y
// él se agarra la cabeza.
export const desde = (vv) => vv.frase(5).t("y");
export const entrada = "barrido";
const T0 = f(5).t("y"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.fondo(g, "oficina-noche", t, T0, Tfin, { z0: 1.12, z1: 1.18 });
  p.elCara(g, t, 540, 1030, 1.35, { postura: "sentada", silla: false, cara: "preocupada", pose: "cara en las manos", semilla: 15 });
  g.fillStyle = "#4a2e1e"; g.fillRect(-100, 1400, 1280, 40); g.fillStyle = "#2a1a10"; g.fillRect(-100, 1440, 1280, 600);
  const az = k.azar(23); for (let i = 0; i < 9; i++) { const a = su(tr(t, T0 + i * 0.2, T0 + i * 0.2 + 0.25)); if (a <= 0) continue; g.save(); g.translate(200 + az() * 680, 1395 - (1 - a) * 500 - (i % 3) * 12); g.rotate((az() - 0.5) * 0.4); g.globalAlpha = a; g.fillStyle = "#efe6d6"; g.fillRect(-80, -12, 160, 16); g.fillStyle = "#C9372C"; g.fillRect(-80, -12, 40, 16); g.restore(); }
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
