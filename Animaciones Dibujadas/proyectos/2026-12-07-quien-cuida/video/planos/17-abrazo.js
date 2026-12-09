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
// «…que abraces su corazón.» Zoom: de noche, unos brazos de luz la abrazan por detrás; ella cierra los ojos y llora de alivio.
export const desde = (vv) => vv.frase(7).t("abraces");
export const entrada = "zoom";
const T0 = f(7).t("abraces"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-noche", t, T0, Tfin, { oscuro: 0.4, z0: 1.14, z1: 1.08 });
  const u = su(tr(t, T0, T0 + 0.6));
  p.figuraLuz(g, t, 540, 1800, 1.32, u, { pose: k.poseFrente("brazos abiertos", { izq: [100, 230], der: [-100, 230] }, su(tr(t, T0 + 0.2, T0 + 0.9))) });
  const s = p.ella(g, t, 540, 1840, 1.05, { cara: k.expresion("llora", "paz", u), pose: "manos al pecho", luz: u, semilla: 27 });
  p.corazonLuz(g, s.pecho[0], s.pecho[1], 36, { al: u });
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.4 });
}
