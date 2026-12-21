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
// «Quizás tiene deudas,» Barrido al comedor de noche: sobre la mesa se apilan las facturas; cae una factura grande con
// el sello rojo de VENCIDA; él la mira preocupado.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "barrido";
const T0 = f(4).inicio, Tde = f(4).t("deudas"), Tfin = f(4).t("problemas");
export function dibuja(g, t) {
  p.fondo(g, "comedor-noche", t, T0, Tfin, { z0: 1.08, z1: 1.14 });
  el(g, t, 300, 1900, 1.15, { cara: "preocupada", pose: "cara en las manos", giro: 0.35 });
  de.pilaFacturas(g, t, 780, 1750, mz(80, 380, su(tr(t, T0, Tde + 0.3))));
  const c = su(tr(t, Tde - 0.3, Tde + 0.1));
  de.facturaVencida(g, t, 720, mz(-300, 1150, c), 0.95, su(tr(t, Tde + 0.1, Tde + 0.4)), 1 - c * 0.7);
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.3 });
}
