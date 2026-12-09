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
// «Y cuando necesiten ayuda, pon buenas personas en su camino.» Barrido a la parada del autobús: un joven le ayuda a su papá
// con las bolsas y una joven le da el brazo a su mamá.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "barrido";
const T0 = f(8).inicio, Tbue = f(8).t("buenas"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parada-autobus", t, T0, Tfin, { z0: 1.05, z1: 1.12, y0: 1020, y1: 1040 });
  const u = su(tr(t, Tbue - 0.6, Tbue + 0.2));
  Q(g, t, PA, 300, 1830, 0.9, { cara: k.expresion("cansada", "feliz", u), pose: "con bastón", baston: true, giro: 0.3, semilla: 4 });
  const j = k.figura(g, mz(-100, 460, u), 1840, { tipo: "joven", cara: "sonrie", pose: "sostiene", giro: -0.3, t, esc: 0.88, semilla: 21 });
  g.fillStyle = "#c8a070"; k.redondo(g, j.manoIzq[0] - 10, j.manoIzq[1] - 10, 120, 110, 14); g.fill();
  Q(g, t, MA, 720, 1840, 0.88, { cara: k.expresion("cansada", "feliz", u), pose: "de la mano der", giro: 0.3, semilla: 5 });
  k.figura(g, mz(1200, 900, u), 1840, { tipo: "joven-chica", cara: "sonrie", pose: "de la mano izq", giro: -0.3, t, esc: 0.86, semilla: 22 });
  p.corazonesSuben(g, t, 560, 1350, tr(t, Tbue, Tfin + 0.3));
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
