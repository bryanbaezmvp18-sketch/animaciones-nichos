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
// «…la salud para seguir adelante» Barrido: su hija juega y salta, sana; un corazón de luz late sobre ella.
export const desde = (vv) => vv.frase(7).t("la");
export const entrada = "barrido";
const T0 = f(7).t("la"), Tfin = f(7).t("ni");
export function dibuja(g, t) {
  p.fondo(g, "campo-flores", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const salto = Math.abs(Math.sin((t - T0) * 7)) * 60;
  Q(g, t, p.MAMA, 330, 1820, 0.95, { cara: "feliz", pose: "manos al pecho", giro: 0.3, semilla: 4 });
  const s = Q(g, t, p.HIJA, 700, 1840 - salto, 0.9, { cara: "ríe", pose: "manos al cielo", semilla: 6 });
  p.corazonLuz(g, s.cabeza[0], s.cabeza[1] - 160, 40, { al: 1 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
