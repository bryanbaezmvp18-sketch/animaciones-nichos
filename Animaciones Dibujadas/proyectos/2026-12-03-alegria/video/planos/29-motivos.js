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
// «…y enséñame a encontrar nuevos motivos para sonreír.» Barrido: en el parque, aparecen sus motivos para sonreír alrededor;
// ríe con los brazos abiertos.
export const desde = (vv) => vv.frase(12).t("y");
export const entrada = "barrido";
const T0 = f(12).t("y"), Tmot = f(12).t("motivos"), Tfin = f(13).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12, y0: 1050, y1: 1050 });
  const u = su(tr(t, T0, Tmot));
  p.el(g, t, 540, 1850, 1.05, { cara: k.expresion("sonrie", "ríe", u), pose: k.poseFrente("mano al pecho", "brazos abiertos", u), luz: u, semilla: 32 });
  [["Mi familia", 270, 760], ["Mi fe", 820, 700], ["Un nuevo día", 280, 1060], ["La vida", 830, 1020], ["Mis sueños", 540, 560]].forEach(([w, x, y], i) => p.motivo(g, w, x, y + Math.sin(t * 2 + i) * 10, su(tr(t, Tmot - 0.8 + i * 0.2, Tmot - 0.5 + i * 0.2))));
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
