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
// «Sí, de ti… que estás viendo este video.» Destello al primer plano: mira su celular, sorprendida, y sonríe; la pantalla le
// ilumina la cara con luz cálida.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "destello";
const T0 = f(2).inicio, Tvid = f(2).t("viendo"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a1c20", "#080506");
  zoomEn(g, 540, 1000, mz(1.0, 1.08, su(tr(t, T0, Tfin))) * k.golpeZoom(t, T0 + 0.6, 0.04), () => {
    const s = p.ella(g, t, 540, 900, 2.3, { cara: k.expresion("sorpresa", "feliz", su(tr(t, T0 + 0.4, Tvid))), pose: { izq: [-40, 150], der: [40, 150] }, semilla: 4 });
    p.celularPeq(g, medio(s)[0], medio(s)[1] - 90, 2.2);
    k.luzCalida(g, 540, 900, 700, 0.6);
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
