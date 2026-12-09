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
// «Y que cada sacrificio encuentre sentido en el futuro que están construyendo.» Barrido: los ladrillos vuelan a su sitio y se
// levanta la casa para su familia, con la ventana encendida.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "barrido";
const T0 = f(9).inicio, Tfut = f(9).t("futuro"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  const u = tr(t, T0 + 0.2, Tfin - 0.3);
  zoomEn(g, 540, 1300, mz(1.05, 0.95, su(tr(t, T0, Tfin))), () => {
    p.ruinas(g, t, u, { cielo: 0.4 + 0.6 * su(u) });
    p.el(g, t, 990, 1800, 0.6, { cara: k.expresion("cansada", "feliz", su(u)), pose: "manos al pecho", giro: -0.5, luz: su(u), semilla: 18 });
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.3 });
}
