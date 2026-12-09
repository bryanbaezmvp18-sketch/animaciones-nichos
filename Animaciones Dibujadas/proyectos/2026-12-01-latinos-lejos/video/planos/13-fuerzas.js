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
// «…y dales fuerzas cuando el cansancio quiera vencerlos.» Barrido: apoyado en la pared, agotado; la luz lo llena y se
// endereza firme.
export const desde = (vv) => vv.frase(5).t("y");
export const entrada = "barrido";
const T0 = f(5).t("y"), Tfue = f(5).t("fuerzas"), Tcan = f(5).t("cansancio"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.fondo(g, "calle-noche-lluvia", t, T0, Tfin, { z0: 1.1, z1: 1.18 });
  const u = su(tr(t, Tcan, Tfin));
  k.rayosLuz(g, t, 540, -200, 0, 600, 1600, 0.7 * u);
  p.el(g, t, 540, 1820, 1.15, { cara: k.expresion("cansada", "esperanza", u), pose: k.poseFrente("cara en las manos", "en la cintura", u), inclina: 0.12 * (1 - u), luz: u, semilla: 14 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
