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
// «Señor, hoy quiero pedirte por esa persona que siempre ayuda,» Fundido a la parada: ella carga las bolsas de su vecina mayor y
// la ayuda a subir; ella sonríe aunque se ve cansada.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "fundido";
const T0 = f(2).inicio, Tayu = f(2).t("ayuda"), Tfin = f(2).t("escucha") - 0.08;
export function dibuja(g, t) {
  p.fondo(g, "parada-autobus", t, T0, Tfin, { z0: 1.05, z1: 1.12, y0: 1030, y1: 1030 });
  Q(g, t, p.VECINA, 660, 1840, 0.92, { cara: "feliz", pose: "con bastón", baston: true, giro: -0.3, semilla: 6 });
  const s = p.ella(g, t, mz(330, 440, su(tr(t, T0, Tayu))), 1840, 1.0, { cara: "sonrie", pose: "carga", giro: 0.4, paso: (t - T0) * 3 * (1 - su(tr(t, Tayu - 0.5, Tayu))), semilla: 7 });
  const [mx, my] = medio(s);
  g.fillStyle = "#c8a070"; k.redondo(g, mx - 110, my - 120, 120, 140, 14); g.fill(); g.fillStyle = "#b08a5a"; k.redondo(g, mx - 10, my - 100, 110, 120, 14); g.fill();
  g.fillStyle = "#6aa86a"; g.beginPath(); g.arc(mx - 60, my - 125, 22, 0, Math.PI * 2); g.fill(); g.fillStyle = "#e8b84a"; g.fillRect(mx + 20, my - 130, 20, 40);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
