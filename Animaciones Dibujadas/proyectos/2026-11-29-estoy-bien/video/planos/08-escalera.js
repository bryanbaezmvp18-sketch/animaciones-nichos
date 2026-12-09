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
const noche = (g) => p.oscuro(g, "#1c1a2a", "#05050a");
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «Señor, estoy cansado… pero no quiero rendirme.» Barrido: sentado en la escalera, agotado; en «pero» se agarra del
// barandal y se pone de pie.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido";
const T0 = f(5).inicio, Tper = f(5).t("pero"), Tren = f(5).t("rendirme"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  zoomEn(g, 540, 1300, mz(1.0, 1.1, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tren, 0.04), () => {
    p.escalera(g, t);
    const w = su(tr(t, Tper - 0.1, Tper + 0.5));
    dos(g, w, () => p.el(g, t, 520, 1560, 1.15, { postura: "sentada", silla: false, cara: "cansada", pose: { izq: [-60, 230], der: [60, 230] }, inclina: 0.15, semilla: 7 }), () => p.el(g, t, 560, 1760, 1.15, { cara: k.expresion("cansada", { enojo: 0.35, alza: 0.3 }, su(tr(t, Tper + 0.3, Tren))), pose: { izq: [-122, 272], der: [330, -40] }, giro: 0.3, semilla: 7 }));
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
