import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «…y comienza a agradecer por todo lo que has superado.» Zoom: con las manos en el pecho, agradece; a su alrededor se
// encienden en oro los recuerdos de lo que superó.
export const desde = (vv) => vv.frase(11).t("comienza");
export const entrada = "zoom";
const T0 = f(11).t("comienza"), Tagr = f(11).t("agradecer"), Tfin = f(12).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#3a2418", "#0e0806");
  k.luzCalida(g, 540, 1100, 900, 0.7);
  zoomEn(g, 540, 1150, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const s = p.ella(g, t, 540, 1150, 1.55, { cara: k.expresion("ora", "feliz", su(tr(t, Tagr, Tfin))), pose: "manos al pecho", luz: 0.8, semilla: 14 });
    p.recuerdos(g, t, s.cabeza[0], s.cabeza[1] + 40, tr(t, Tagr - 0.2, Tfin));
  });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
