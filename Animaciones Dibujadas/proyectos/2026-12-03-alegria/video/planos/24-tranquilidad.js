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
// «…y todo aquello que me ha quitado la tranquilidad.» Barrido: la caja se deshace en luz entre las manos de Dios; él respira
// tranquilo.
export const desde = (vv) => vv.frase(10).t("y");
export const entrada = "barrido";
const T0 = f(10).t("y"), Ttra = f(10).t("tranquilidad"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  p.fondo(g, "iglesia-amanecer", t, T0, Tfin, { z0: 1.12, z1: 1.18, y0: 1080, y1: 1080 });
  const u = su(tr(t, T0, Ttra));
  k.rayosLuz(g, t, 540, -200, 0, 800, 1700, 0.5 + 0.3 * u);
  p.el(g, t, 540, 1840, 1.1, { postura: "arrodillada", cara: k.expresion("ora arriba", "paz", u), pose: k.poseFrente("manos al cielo", "manos al pecho", su(tr(t, Ttra - 0.4, Tfin))), luz: u, semilla: 26 });
  p.cajaTriste(g, t, 540, mz(1130, 700, u), 0.9, u);
  m.manoLuz(g, 410, 840 - u * 200, 0.9, -2.6, 1 - u * 0.6); m.manoLuz(g, 670, 840 - u * 200, 0.9, 2.6, 1 - u * 0.6);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
