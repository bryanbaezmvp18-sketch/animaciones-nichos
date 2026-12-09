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
// «…y las lágrimas que esconde detrás de una sonrisa.» Barrido hacia abajo: sonríe a los demás… se da la vuelta y, a solas, le
// cae una lágrima.
export const desde = (vv) => vv.frase(3).t("lagrimas");
export const entrada = "barrido-abajo";
const T0 = f(3).t("lagrimas"), Tson = f(3).t("sonrisa"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.4, z0: 1.18, z1: 1.22 });
  const u = su(tr(t, T0 + 0.5, Tson - 0.2));
  zoomEn(g, 540, 900, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const s = k.figura(g, 540, 1900, { ...p.ELLA, cara: k.expresion("sonrie", "llora", u), pose: k.poseFrente("abajo", "seca lágrima", su(tr(t, Tson - 0.3, Tfin))), giro: mz(0, 0.5, u), t, esc: 2.0, semilla: 12 });
    k.brillo(g, s.cabeza[0], s.cabeza[1], 300, "160,190,255", 0.25 * u);
  });
  p.frio(g, 0.25 * u);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
