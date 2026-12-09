import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Que nunca les falte alguien que las escuche y las abrace.» Barrido a la sala: una amiga la escucha con un café y,
// en «abrace», se abrazan.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "barrido";
const T0 = f(9).inicio, Ta = f(9).t("abrace"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-dia", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const j = su(tr(t, Ta - 0.5, Ta + 0.3));
  k.abrazoLado(g, t, M.AMIGA, M.MADRE, 540, 1880, 1.1, { caraA: k.expresion("sonrie", "paz", j), caraB: k.expresion("triste", "llora", j), juntos: j, luz: 0.3 });
  g.save(); g.globalAlpha *= 1 - j; k.objeto(g, "taza", 300, 1300, 0.6, { t }); g.restore();
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
