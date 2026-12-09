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
// «…para trabajar en un país que no lo vio nacer.» Barrido a la calle al amanecer: camina hacia la cámara con su lonchera,
// rumbo al trabajo.
export const desde = (vv) => vv.frase(3).t("madrugada");
export const entrada = "barrido";
const T0 = f(3).t("madrugada"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parada-autobus", t, T0, Tfin, { z0: 1.1, z1: 1.2, y0: 1040, y1: 1080, tinte: "120,140,200", tinteAl: 0.25 });
  const u = su(tr(t, T0, Tfin));
  const s = p.el(g, t, 540, mz(1760, 1840, u), mz(0.8, 1.05, u), { cara: { enojo: 0.2, cierra: 0.2, sonrisa: 0.1 }, paso: (t - T0) * 6, semilla: 8 });
  g.fillStyle = "#3a5a8c"; k.redondo(g, s.manoDer[0] - 26, s.manoDer[1] - 10, 52, 44, 8); g.fill();
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
