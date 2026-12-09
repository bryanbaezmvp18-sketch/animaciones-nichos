import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
// «…pero eso no significa que no pueda convertirse en algo hermoso.» Zoom: los pedazos se juntan unidos con oro y de la
// vasija salen flores.
export const desde = (vv) => vv.frase(8).t("pero");
export const entrada = "zoom";
const T0 = f(8).t("pero"), Tsig = f(8).t("significa"), Ther = f(8).t("hermoso"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#3a2a20", "#0e0806");
  const une = su(tr(t, Tsig - 0.3, Ther - 0.2));
  k.luzCalida(g, 540, 1200, 900, 0.3 + 0.6 * une);
  zoomEn(g, 540, 1300, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    g.fillStyle = "#2a1c14"; g.fillRect(0, 1640, 1080, 280);
    p.vasija(g, t, 540, 1440, 1.0, { rompe: 1, une, flores: tr(t, Ther - 0.4, Tfin) });
  });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
