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
// «Señor, donde haya angustia, lleva tu paz.» Destello al río: él, sentado en la orilla, angustiado, con la cara entre
// las manos; en «paz» baja una paloma blanca entre rayos de luz y él levanta la cara en calma.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "destello";
const T0 = f(5).inicio, Tpa = f(5).t("lleva"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.fondo(g, "rio-dia", t, T0, Tfin, { z0: 1.12, z1: 1.04, oscuro: mz(0.3, 0, su(tr(t, Tpa, Tfin))) });
  const u = su(tr(t, Tpa - 0.1, Tpa + 0.7));
  k.rayosLuz(g, t, 540, -200, 0, 700, 1900, 0.55 * u);
  el(g, t, 540, 1880, 1.15, { postura: "sentada", silla: false, cara: k.expresion("preocupada", "paz", u), pose: k.poseFrente("cara en las manos", "manos al pecho", u), luz: 0.6 * u });
  p.paloma(g, t, mz(1150, 640, u), mz(250, 900, u), 1.3, su(tr(t, Tpa - 0.4, Tpa)));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
