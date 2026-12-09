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
// «…y consuela esos corazones que sueñan con volver a abrazarse.» Barrido a la pantalla partida: arriba él mira la luna desde
// la ciudad; abajo su familia mira la misma luna desde casa; en «abrazarse» los dos lados se iluminan.
export const desde = (vv) => vv.frase(6).t("y");
export const entrada = "barrido";
const T0 = f(6).t("y"), Tsue = f(6).t("suenan"), Tabr = f(6).t("abrazarse"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  const u = su(tr(t, Tabr - 0.5, Tabr + 0.3));
  p.llamadaPartida(g, t, (g) => {
    k.fondoFoto(g, "cielo-estrellado", { x: 540, y: 700, z: 1.1 });
    p.el(g, t, 540, 1050, 1.0, { cara: k.expresion({ triste: 0.5, alza: 0.8 }, "esperanza", u), pose: "manos al pecho", luz: u, semilla: 15 });
  }, (g) => {
    k.fondoFoto(g, "cielo-estrellado", { x: 540, y: 600, z: 1.1 });
    p.quien(g, t, p.MAMA, 330, 1050, 0.9, { cara: k.expresion({ triste: 0.5, alza: 0.8 }, "esperanza", u), pose: "manos al pecho", giro: 0.3, luz: u, semilla: 4 });
    p.quien(g, t, p.HIJA, 640, 1070, 0.75, { cara: k.expresion({ triste: 0.4, alza: 0.8 }, "sonrie", u), pose: "manos al pecho", luz: u, semilla: 6 });
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.3 });
}
