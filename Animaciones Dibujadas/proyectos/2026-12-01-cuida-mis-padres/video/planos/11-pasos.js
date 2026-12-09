import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const PA = p.PAPA, MA = p.MAMI;
// «…protege sus pasos» Barrido al camino de la mañana: su papá camina despacio con su bastón y cada paso se ilumina.
export const desde = (vv) => vv.frase(5).t("protege");
export const entrada = "barrido";
const T0 = f(5).t("protege"), Tfin = f(5).t("y");
export function dibuja(g, t) {
  p.fondo(g, "camino-niebla", t, T0, Tfin, { z0: 1.05, z1: 1.15, y0: 1100, y1: 1150, oscuro: 0.3 });
  { const vg = g.createLinearGradient(0, 0, 0, 700); vg.addColorStop(0, "rgba(20,16,30,0.75)"); vg.addColorStop(1, "rgba(20,16,30,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 700); }
  const u = su(tr(t, T0, Tfin));
  for (let i = 0; i < 5; i++) { const a = su(tr(t, T0 + i * 0.2, T0 + i * 0.2 + 0.3)); g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,214,150,${0.5 * a})`; g.beginPath(); g.ellipse(540 + (i % 2 ? 30 : -30), 1880 - i * 30, 50, 12, 0, 0, Math.PI * 2); g.fill(); g.restore(); }
  Q(g, t, PA, 540, mz(1820, 1760, u), mz(1.0, 0.85, u), { cara: "sonrie", pose: "con bastón", baston: true, paso: (t - T0) * 4, semilla: 4 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
