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
// «Tal vez esta semana no conseguiste todo lo que esperabas.» Zoom a su lista de la semana: unas casillas marcadas y otras
// con una cruz roja.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "zoom";
const T0 = f(4).inicio, Tcon = f(4).t("conseguiste"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a1c14", "#0a0605");
  k.luzCalida(g, 540, 1100, 800, 0.7);
  p.lista(g, t, 540, 1150, mz(1.0, 1.12, su(tr(t, T0, Tfin))), tr(t, T0 + 0.2, Tcon + 1.0));
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
