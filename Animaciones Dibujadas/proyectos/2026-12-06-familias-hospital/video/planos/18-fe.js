import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Que nunca les falten la fe, la paciencia» Barrido: la madre, sentada junto a la cama, lee la Biblia tranquila
// mientras pasa el tiempo.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "barrido";
const T0 = f(9).inicio, Tfin = f(9).t("ni");
export function dibuja(g, t) {
  p.fondo(g, "cuarto-hospital", t, T0, Tfin, { z0: 1.05, z1: 1.14 });
  k.objeto(g, "reloj", 820, 540, 0.75, { t, rapido: 3 });
  Q(g, t, M.MADRE, 520, 1880, 1.15, { postura: "sentada", cara: "paz", pose: "lee biblia", semilla: 21 });
  k.brillo(g, 520, 1450, 300, "255,226,160", 0.4);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
