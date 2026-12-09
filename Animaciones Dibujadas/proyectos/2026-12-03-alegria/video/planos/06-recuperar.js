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
// «Ayúdame a recuperar la alegría que tenía antes.» Barrido al primer plano: su cara, gris y apagada, recupera el color poco
// a poco y asoma una sonrisa.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "barrido";
const T0 = f(3).inicio, Tale = f(3).t("alegria"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.3, z0: 1.15, z1: 1.2 });
  const u = su(tr(t, Tale - 0.4, Tfin));
  zoomEn(g, 540, 900, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => p.elCara(g, t, 540, 900, 2.1, { cara: k.expresion("triste", "sonrie", u), pose: "mano al pecho", luz: u, semilla: 5 }));
  p.gris(g, 1 - u);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
