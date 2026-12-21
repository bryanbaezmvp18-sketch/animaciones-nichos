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
// «escucha esta oración.» Destello a la capilla del pueblo: se detiene, deja la roca y mira arriba; desde el cielo bajan
// rayos de luz y ondas suaves, como una voz; su cara se calma.
export const desde = (vv) => vv.frase(2).t("escucha");
export const entrada = "destello";
const T0 = f(2).t("escucha"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.fondo(g, "capilla-pueblo", t, T0, Tfin, { z0: 1.12, z1: 1.05 });
  const u = su(tr(t, T0, Tfin - 0.3));
  k.rayosLuz(g, t, 540, -200, 0, 800, 1900, 0.55 * u);
  fa.ondasVoz(g, t, 540, 560, 420, u);
  el(g, t, 540, 1880, 1.2, { cara: k.expresion("cansada", "paz", u), pose: "mano al pecho", luz: 0.6 * u });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
