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
// «Cuando mis fuerzas se agoten, sostenme.» Barrido: se desploma de rodillas… y unas manos de luz enormes lo sostienen.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "barrido";
const T0 = f(9).inicio, Tago = f(9).t("agoten"), Tsos = f(9).t("sostenme"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a1c18", "#08060a");
  const u = su(tr(t, Tsos - 0.4, Tsos + 0.3));
  zoomEn(g, 540, 1300, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    m.manoLuz(g, 380, 1700, 1.6, 0.9, u); m.manoLuz(g, 700, 1700, 1.6, -0.9, u);
    dos(g, su(tr(t, Tago - 0.3, Tago + 0.2)), () => p.el(g, t, 540, 1760, 1.15, { cara: "cansada", pose: "abajo", inclina: 0.1, semilla: 14 }), () => p.el(g, t, 540, 1760, 1.15, { postura: "arrodillada", cara: k.expresion("llora", "paz", u), pose: "cara en las manos", luz: u, inclina: 0.15 * (1 - u), semilla: 14 }));
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
