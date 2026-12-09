import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Señor, enséñame a» Destello al bosque con luz: él, con la mano en el pecho, levanta la vista al cielo.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "destello";
const T0 = f(8).inicio, Ten = f(8).t("ensename"), Tfin = f(8).t("demostrarles") - 0.12;
export function dibuja(g, t) {
  p.fondo(g, "bosque-luz", t, T0, Tfin, { z0: 1.1, z1: 1.18 });
  const u = su(tr(t, T0, Ten + 0.3));
  k.rayosLuz(g, t, 700, -100, 0.15, 600, 1900, 0.6);
  p.elCara(g, t, 540, 1080, 1.9, { cara: k.expresion("ora", "esperanza", u), pose: "mano al pecho", luz: u, semilla: 2 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
