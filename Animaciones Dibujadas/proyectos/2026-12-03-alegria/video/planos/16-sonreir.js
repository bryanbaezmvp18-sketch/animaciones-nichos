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
// «Enséñame a sonreír nuevamente,» Barrido al primer plano: con la luz de la mañana, su cara se ilumina y sonríe de verdad.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido";
const T0 = f(7).inicio, Tson = f(7).t("sonreir"), Tfin = f(7).t("disfrutar") - 0.06;
export function dibuja(g, t) {
  p.fondo(g, "cocina-dia", t, T0, Tfin, { z0: 1.15, z1: 1.2 });
  const u = su(tr(t, Tson - 0.2, Tson + 0.6));
  k.rayosLuz(g, t, 800, -200, 0, 600, 1600, 0.6 * u);
  zoomEn(g, 540, 900, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => p.elCara(g, t, 540, 900, 2.1, { cara: k.expresion("neutra", "feliz", u), pose: "mano al pecho", luz: u, semilla: 16 }));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
