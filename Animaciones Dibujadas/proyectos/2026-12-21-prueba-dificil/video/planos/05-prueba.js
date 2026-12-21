import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
import * as de from "../deudas.js";
import * as eb from "../estoybien.js";
import * as vo from "../volver.js";
import * as ca from "../caracter.js";
import * as fa from "../familia.js";
import * as co from "../corazon.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// el protagonista de este video: chaqueta azul
const JOSE = { tipo: "hombre", ropa: { chaqueta: "#2f6bb0", chaqueta2: "#1d4578", claro: "#5f95d6" } };
const ESPOSA = { tipo: "mujer", pelo: "largo", ropa: { chaqueta: "#c2508a", chaqueta2: "#8a2f5e", claro: "#e07fb0", pelo: "#2a1a12" } };
const el = (g, t, x, suelo, esc, o = {}) => Q(g, t, JOSE, x, suelo, esc, { semilla: 7, ...o });
// «por la persona que está pasando por una prueba difícil.» Barrido a la parada del autobús con lluvia: él, sentado,
// mojado, con la cabeza entre las manos; una nube oscura llueve solo sobre él.
export const desde = (vv) => vv.frase(3).t("por");
export const entrada = "barrido";
const T0 = f(3).t("por"), Tpr = f(3).t("prueba"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parada-autobus", t, T0, Tfin, { z0: 1.05, z1: 1.13, oscuro: 0.35, tinte: "110,130,190", tinteAl: 0.3 });
  const u = su(tr(t, Tpr - 0.4, Tpr + 0.2));
  el(g, t, 540, 1860, 1.15, { postura: "sentada", silla: false, cara: k.expresion("triste", "llora", u), pose: k.poseFrente("abajo", "cara en las manos", u) });
  p.lluvia(g, t, 1);
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.3 });
}
