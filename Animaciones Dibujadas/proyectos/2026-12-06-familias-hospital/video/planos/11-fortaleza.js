import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Dales fortaleza,» Barrido: el hijo se pone de pie junto a su silla; baja la luz sobre él.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "barrido";
const T0 = f(6).inicio, Tf = f(6).t("fortaleza"), Tfin = f(6).t("calma");
export function dibuja(g, t) {
  p.fondo(g, "cuarto-hospital", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = su(tr(t, Tf - 0.2, Tf + 0.5));
  k.rayosLuz(g, t, 540, -200, 0, 800, 1900, 0.6 * u);
  k.objeto(g, "suero", 860, 1880, 1.0, { t });
  Q(g, t, M.BATA, 540, 1880, 1.15, t < Tf ? { ...M.SILLA_RUEDAS, cara: "cansada", pose: "abajo", semilla: 9 } : { cara: k.expresion("cansada", "esperanza", u), pose: k.poseFrente("abajo", "manos al cielo", u), luz: 0.6 * u, semilla: 9 });
  k.brillo(g, 540, 1300, 500, "255,236,190", 0.6 * Math.max(0, 1 - Math.abs(t - Tf) / 0.3));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
