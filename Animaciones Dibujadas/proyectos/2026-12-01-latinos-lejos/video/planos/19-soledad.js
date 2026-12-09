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
// «Señor, cuando la soledad los visite, recuérdales que no están olvidados.» Destello: solo en un banco del parque, de noche;
// en «recuérdales» una figura de luz se sienta a su lado y le llegan corazones de su familia.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "destello";
const T0 = f(8).inicio, Trec = f(8).t("recuerdales"), Tolv = f(8).t("olvidados"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { oscuro: 0.45, tinte: "120,140,200", tinteAl: 0.35, z0: 1.15, z1: 1.25, y0: 1100, y1: 1120 });
  const u = su(tr(t, Trec - 1.0, Trec + 0.6)) ** 2;
  p.figuraLuz(g, t, 700, 1780, 0.95, u, { postura: "sentada", silla: false, pose: { izq: [-200, 0], der: [70, 220] }, giro: -0.4 });
  p.el(g, t, 420, 1780, 0.95, { postura: "sentada", silla: false, cara: k.expresion("triste", "paz", su(tr(t, Tolv - 0.3, Tfin))), pose: { izq: [-70, 220], der: [70, 220] }, luz: u, giro: 0.3, semilla: 17 });
  p.corazonesSuben(g, t, 560, 1500, tr(t, Tolv - 0.3, Tfin + 0.4));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
