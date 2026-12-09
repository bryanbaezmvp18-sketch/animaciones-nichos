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
// «¡Es viernes!» Fotograma 0: la hoja del calendario «VIERNES» con una carita feliz; estalla el confeti.
export const desde = 0;
const Tvie = f(1).t("viernes"), Tfin = f(1).t("y");
export function dibuja(g, t) {
  p.oscuro(g, "#4a2a3a", "#140a10");
  k.luzCalida(g, 540, 1100, 900, 0.7);
  p.calendarioViernes(g, t, 540, 1150, mz(0.9, 1.05, su(tr(t, 0, Tfin))), tr(t, Tvie, Tvie + 0.4));
  p.confeti(g, t, 0, 0, 1080, 1920, su(tr(t, Tvie - 0.1, Tvie + 0.3)), Tvie);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
