import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as al from "../alegria.js";
import * as vo from "../volver.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
const piedras = (g, x, y, s, a = 1) => { if (a <= 0.003) return; g.save(); g.globalAlpha *= a; p.piedra(g, x - 70 * s, y, 70 * s, 0.2); p.piedra(g, x + 70 * s, y + 10 * s, 64 * s, -0.3); p.piedra(g, x, y - 90 * s, 72 * s, 0.5); g.restore(); };
// «Recuérdale que no está sola,» Barrido arriba al bosque de luz: ella, sola entre los árboles, se abraza; a su lado
// aparece la figura de luz de Jesús y le pone la mano en el hombro; ella sonríe.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido-v";
const T0 = f(7).inicio, Tso = f(7).t("sola"), Tfin = f(7).t("porque");
export function dibuja(g, t) {
  p.fondo(g, "bosque-luz", t, T0, Tfin, { z0: 1.06, z1: 1.12 });
  const u = su(tr(t, Tso - 0.6, Tso + 0.2));
  p.luzJesus(g, t, mz(860, 720, u), 1870, 1.15, u, { giro: -0.4, pose: "mano extendida" });
  ella(g, t, 430, 1880, 1.1, { cara: k.expresion("triste", "feliz", u), pose: k.poseFrente("se abraza", "mano al pecho", u), giro: 0.35, luz: 0.5 * u });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
