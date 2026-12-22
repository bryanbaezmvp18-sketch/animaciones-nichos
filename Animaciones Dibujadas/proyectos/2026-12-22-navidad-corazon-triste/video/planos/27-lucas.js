import * as k from "#kit";
import { v } from "#voz";
import * as e from "../esc.js";
import * as n from "../navidad.js";
import * as sp from "../s/piezas.js";
import * as sm from "../s/mundo.js";
import * as fa from "../s/familia.js";
import * as de from "../s/deudas.js";
import * as co from "../s/corazon.js";
import * as al from "../s/alegria.js";
import * as vo from "../s/volver.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (i) => v.frase(i);
const fig = (g, t, P, x, suelo, esc, o = {}) => k.figura(g, x, suelo, { ...P, ...o, ropa: { ...(P.ropa || {}), ...(o.ropa || {}) }, t, esc });
const MAMA = { tipo: "mujer", pelo: "largo", ropa: { chaqueta: "#b8322c", chaqueta2: "#7e1f1a", claro: "#e0645a", pelo: "#2a1a12" } };
const PAPA = { tipo: "hombre", ropa: { chaqueta: "#2f6b4a", chaqueta2: "#1d4a32", claro: "#5a9a72" } };
const HIJO = { tipo: "nino", ropa: { chaqueta: "#3a6ac0", chaqueta2: "#24488a", claro: "#6a94e0" } };
const HIJA = { tipo: "nina", ropa: { chaqueta: "#e0a040", chaqueta2: "#a0702a", claro: "#f2c878" } };
const ABUELA = { tipo: "abuela", ropa: { chaqueta: "#7a4a8c", chaqueta2: "#52305e", claro: "#a678b8" } };
const ABUELO = { tipo: "abuelo" };
// «Lucas 2:11.» Barrido a la Biblia de cerca: sobre sus páginas se escribe en letras de luz «Lucas 2:11».
export const desde = (vv) => vv.frase(14).inicio;
export const entrada = "barrido";
const T0 = f(14).inicio, Tfin = f(15).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: -40, z: 1.25 }, { x: 40, z: 1.4 });
  e.escena(g, t, c, { fondo: "nv-biblia-vela", fo: { desenfoque: 3, oscuro: 0.2 }, bloom: 0.55 });
  e.versiculo(g, ["Lucas 2:11"], 540, 900, 130, tr(t, T0, T0 + 0.8));
}
