import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Hay personas que salieron de su país buscando una vida mejor,» Fotograma 0: en la parada del autobús, con su maleta, se
// despide de su mamá, su esposa y su hija.
export const desde = 0;
const Tsal = f(1).t("salieron"), Tfin = f(1).t("pero");
export function dibuja(g, t) {
  p.fondo(g, "parada-autobus", t, 0, Tfin, { z0: 1.0, z1: 1.1, y0: 1000, y1: 1040 });
  const sal = (o) => k.poseFrente("abajo", "saluda", 0.6 + 0.4 * Math.sin(t * 7 + o));
  Q(g, t, p.MAMA, 600, 1820, 0.9, { cara: "llora", pose: "mano al pecho", giro: -0.3, semilla: 4 });
  Q(g, t, p.ESPOSA, 780, 1830, 0.92, { cara: "triste", pose: sal(1), giro: -0.4, semilla: 5 });
  Q(g, t, p.HIJA, 930, 1850, 0.75, { cara: "llora", pose: sal(2), giro: -0.4, semilla: 6 });
  const s = p.el(g, t, mz(330, 260, su(tr(t, Tsal, Tfin))), 1830, 1.0, { cara: "triste", pose: { izq: [-140, 260], der: [100, 200] }, giro: 0.5, semilla: 2 });
  p.maleta(g, s.manoIzq[0] - 10, s.manoIzq[1] + 10, 0.9);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
