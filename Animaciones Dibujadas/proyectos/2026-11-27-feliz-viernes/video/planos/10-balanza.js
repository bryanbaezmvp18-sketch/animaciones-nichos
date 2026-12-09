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
// «Quizás las preocupaciones fueron más grandes que tus alegrías,» Barrido: una balanza; las piedras oscuras de las
// preocupaciones pesan más que los corazoncitos de las alegrías.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido";
const T0 = f(5).inicio, Tgra = f(5).t("grandes"), Tfin = f(5).t("y");
export function dibuja(g, t) {
  p.oscuro(g, "#24202e", "#08060c");
  const inc = -su(tr(t, T0 + 0.3, Tgra + 0.2)) + Math.sin(t * 6) * 0.02;
  zoomEn(g, 540, 1200, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => p.balanza(g, t, 540, 1050, 1.1, inc));
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
