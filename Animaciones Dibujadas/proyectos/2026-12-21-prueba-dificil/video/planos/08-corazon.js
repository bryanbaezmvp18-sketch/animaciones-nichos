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
// «o un corazón lleno de tristeza.» Zoom a su pecho: un corazón grande, partido en grietas, late despacio bajo una luz
// azul; detrás, él cabizbajo en su cuarto.
export const desde = (vv) => vv.frase(4).t("un");
export const entrada = "zoom";
const T0 = f(4).t("un"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-dia", t, T0, Tfin, { z0: 1.1, z1: 1.16, oscuro: 0.45, tinte: "90,120,200", tinteAl: 0.45 });
  el(g, t, 540, 2550, 1.9, { cara: "triste", pose: "abajo" });
  const u = su(tr(t, T0, T0 + 0.6));
  co.corazon(g, t, 540, 1470, 150 * mz(0.6, 1, u), { grietas: 1, brillo: 0.3, al: u });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.3 });
}
