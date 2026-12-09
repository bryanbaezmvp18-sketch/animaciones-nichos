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
// «…aunque por dentro extrañen su hogar.» Destello: de noche, solo en su cuarto, abraza la foto de su familia.
export const desde = (vv) => vv.frase(4).t("aunque");
export const entrada = "destello";
const T0 = f(4).t("aunque"), Thog = f(4).t("hogar"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-noche", t, T0, Tfin, { oscuro: 0.5, tinte: "120,140,200", tinteAl: 0.3, z0: 1.05, z1: 1.15 });
  p.el(g, t, 500, 1800, 1.1, { postura: "sentada", silla: false, cara: "llora", pose: "se abraza", inclina: 0.1, semilla: 12 });
  k.brillo(g, 500, 1250, 200, "255,214,150", 0.4 * su(tr(t, Thog - 0.3, Tfin)));
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
