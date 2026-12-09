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
// «En el nombre de Jesús, amén.» Fundido: vuelve la lluvia del principio… pero ahora son ellos los que sostienen el paraguas
// sobre ella; ella sonríe. «AMÉN».
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "fundido";
const T0 = f(8).inicio, Tamen = f(8).t("amen"), FIN = v.duracion;
export function dibuja(g, t) {
  p.fondo(g, "calle-noche-lluvia", t, T0, FIN, { oscuro: 0.15, z0: 1.12, z1: 1.05 });
  k.luzCalida(g, 540, 1300, 900, 0.7);
  Q(g, t, p.VECINA, 250, 1840, 0.85, { cara: "feliz", pose: "con bastón", baston: true, giro: 0.3, semilla: 28 });
  p.ella(g, t, 480, 1830, 1.0, { cara: "feliz", pose: "manos al pecho", luz: 0.6, semilla: 29 });
  Q(g, t, p.NINA, 640, 1850, 0.8, { cara: "feliz", pose: "de la mano izq", giro: -0.3, semilla: 30 });
  const a = Q(g, t, p.AMIGA, 800, 1830, 0.95, { cara: "sonrie", pose: { izq: [-150, -170], der: [122, 272] }, giro: -0.4, semilla: 31 });
  p.paraguas(g, t, a.manoIzq[0], a.manoIzq[1], 1.2, { rot: -0.35, alto: 260, col: "#e0a040", col2: "#a0702a" });
  p.lluvia(g, t, 0.8);
  k.palabraAnimada(g, "AMÉN", 540, 600, t, Tamen - 0.02, { tam: 170 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5, velo: su(tr(t, Tamen - 0.3, Tamen)) });
}
