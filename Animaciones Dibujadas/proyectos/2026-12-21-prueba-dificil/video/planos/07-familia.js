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
// «problemas familiares» Barrido a la sala de día: él y su esposa discuten, se lanzan palabras que duelen; en medio,
// su hija se tapa los oídos, triste.
export const desde = (vv) => vv.frase(4).t("problemas");
export const entrada = "barrido";
const T0 = f(4).t("problemas"), Tfin = f(4).t("un");
export function dibuja(g, t) {
  p.fondo(g, "sala-dia", t, T0, Tfin, { z0: 1.08, z1: 1.14 });
  el(g, t, 230, 1880, 1.0, { cara: "enojada", pose: "señala", giro: 0.6, habla: 1 });
  Q(g, t, ESPOSA, 850, 1880, 1.0, { cara: "enojada", pose: "en la cintura", giro: -0.6, habla: 1, semilla: 23 });
  Q(g, t, { tipo: "nina" }, 540, 1900, 0.75, { cara: "llora", pose: "cara en las manos", semilla: 19 });
  ca.palabrasHirientes(g, t, 330, 1150, 760, 1150, tr(t, T0, Tfin), 7);
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.3 });
}
