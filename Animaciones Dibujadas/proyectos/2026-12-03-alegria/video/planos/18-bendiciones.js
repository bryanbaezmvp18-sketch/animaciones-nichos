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
// «…y a encontrar felicidad en las pequeñas bendiciones de cada día.» Barrido: en la cocina de la mañana, sentado con su café,
// sonríe; aparecen sus pequeñas bendiciones.
export const desde = (vv) => vv.frase(7).t("y");
export const entrada = "barrido";
const T0 = f(7).t("y"), Tben = f(7).t("bendiciones"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.fondo(g, "cocina-dia", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  k.rayosLuz(g, t, 800, -200, 0, 600, 1600, 0.5);
  p.el(g, t, 540, 1700, 1.05, { postura: "sentada", silla: false, cara: "sonrie", pose: { izq: [-60, 200], der: [80, 200] }, semilla: 20 });
  g.fillStyle = "#6a3e22"; g.fillRect(-100, 1580, 1280, 36); g.fillStyle = "#3a2214"; g.fillRect(-100, 1616, 1280, 500);
  p.taza(g, t, 660, 1575, 1.0);
  [["Un café", 260, 700], ["Un abrazo", 800, 640], ["Un nuevo día", 540, 480]].forEach(([w, x, y], i) => p.motivo(g, w, x, y + Math.sin(t * 2 + i) * 10, su(tr(t, Tben - 1.2 + i * 0.3, Tben - 0.9 + i * 0.3))));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
