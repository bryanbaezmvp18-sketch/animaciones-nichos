import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const PA = p.PAPA, MA = p.MAMI;
// «Y si está en tus planes, permíteme volver a abrazarlos» Barrido: llega con su maleta a la casa de sus padres; la puerta se
// abre y salen a recibirlo.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "barrido";
const T0 = f(11).inicio, Tvol = f(11).t("volver"), Tfin = f(11).t("recuperar") - 0.24;
export function dibuja(g, t) {
  p.fondo(g, "iglesia-amanecer", t, T0, Tfin, { z0: 1.05, z1: 1.12, y0: 1080, y1: 1080 });
  const ab = su(tr(t, Tvol - 0.4, Tvol + 0.4));
  g.save(); g.globalAlpha = ab; Q(g, t, PA, 760, 1830, 0.9, { cara: "feliz", pose: "brazos abiertos", giro: -0.4, semilla: 4 }); Q(g, t, MA, 920, 1840, 0.86, { cara: "llora", pose: "brazos abiertos", giro: -0.4, semilla: 5 }); g.restore();
  const s = p.el(g, t, mz(200, 380, su(tr(t, T0, Tvol))), 1840, 1.0, { cara: k.expresion("esperanza", "feliz", ab), pose: { izq: [-140, 260], der: [122, 272] }, giro: 0.5, semilla: 14 });
  p.maleta(g, s.manoIzq[0] - 10, s.manoIzq[1] + 10, 0.85);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
