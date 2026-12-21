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
// «paz cuando su mente no encuentre descanso» Barrido a la playa al atardecer: primer plano; las nubes de sus
// pensamientos se alejan y se deshacen, salen mariposas; ella cierra los ojos y respira en paz.
export const desde = (vv) => vv.frase(6).t("paz");
export const entrada = "barrido";
const T0 = f(6).t("paz"), Tfin = f(6).t("y");
export function dibuja(g, t) {
  p.fondo(g, "playa-atardecer", t, T0, Tfin, { z0: 1.08, z1: 1.15 });
  const u = su(tr(t, T0, Tfin - 0.2));
  ella(g, t, 540, 2500, 1.7, { cara: k.expresion("preocupada", "paz", u), pose: "mano al pecho", luz: u * 0.5 });
  p.nubesPreocupacion(g, t, 540, 860, 1 - u, ["No duermo", "¿Y si...?", "Miedo", "Mañana"], u);
  p.mariposas(g, t, 540, 900, u, 5);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
