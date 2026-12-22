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
// «Quizás perdiste a alguien,» Barrido al cementerio nevado al atardecer: una mujer de rodillas deja flores frente a una
// tumba con velitas; la cámara baja despacio.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "barrido";
const T0 = f(11).inicio, Tfin = f(11).t("enfrentaste");
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { y: -80, z: 1.05 }, { y: 60, z: 1.18 });
  e.escena(g, t, c, {
    fondo: "nv-cementerio-nieve",
    medio: (g) => {
      fig(g, t, MAMA, 420, 1900, 1.1, { postura: "arrodillada", cara: "triste", pose: "sostiene", giro: 0.5, semilla: 3 });
      k.objeto(g, "flores", 700, 1840, 0.9);
      sp.nieve(g, t, 0.4, 30);
    },
    frente: (g) => e.velaCerca(g, t, 1000, 2060, 1.1),
  });
}
