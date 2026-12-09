import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
// «Recuerda esto: no eres las ruinas que dejó tu pasado,» Barrido: entre las ruinas, se levanta del suelo.
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "barrido";
const T0 = f(12).inicio, Trui = f(12).t("ruinas"), Tfin = f(12).t("persona") - 0.32;
export function dibuja(g, t) {
  const lev = su(tr(t, Trui - 0.2, Tfin));
  zoomEn(g, 540, 1400, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    p.ruinas(g, t, 0, { cielo: 0.25 * lev });
    dos(g, su(tr(lev, 0.35, 0.65)), () => k.figura(g, 540, 1800, { ...p.ELLA, postura: "arrodillada", cara: k.expresion("cansada", "esperanza", lev), pose: "abajo", luz: lev, t, esc: 1.0, semilla: 20 }), () => k.figura(g, 540, 1800, { ...p.ELLA, postura: "de pie", cara: k.expresion("cansada", "esperanza", lev), pose: "abajo", luz: lev, t, esc: 1.0, semilla: 20 }));
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
