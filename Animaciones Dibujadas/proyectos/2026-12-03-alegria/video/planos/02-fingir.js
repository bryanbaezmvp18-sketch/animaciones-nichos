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
// «…cuando sonreías sin tener que fingir» Barrido al presente: ya adulto, en la oficina, se pone una máscara sonriente sobre
// su cara triste.
export const desde = (vv) => vv.frase(1).t("sonreias") - 0.2;
export const entrada = "barrido";
const T0 = f(1).t("sonreias") - 0.2, Tfin = f(1).t("fingir"), Tend = f(1).t("y");
export function dibuja(g, t) {
  p.fondo(g, "oficina-noche", t, T0, Tend, { oscuro: 0.25, z0: 1.12, z1: 1.18 });
  const pone = su(tr(t, T0 + 0.3, Tfin));
  const s = p.elCara(g, t, 540, 960, 1.6, { cara: "triste", pose: k.poseFrente("abajo", "cara en las manos", pone * 0.8), semilla: 2 });
  p.mascaraRota(g, t, mz(s.manoDer[0] + 60, s.cabeza[0], pone), mz(s.manoDer[1], s.cabeza[1] + 10, pone), s.r / 60 * 0.95, 0, 1);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
