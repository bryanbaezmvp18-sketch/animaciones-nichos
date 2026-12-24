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
// «Bendice a los que hoy no tienen qué comer,» Barrido a la acera fría de Nochebuena: un señor sentado sobre un cartón,
// con frío, mira las ventanas encendidas a lo lejos; en «comer» una luz cálida baja del cielo sobre él.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido";
const T0 = f(7).inicio, Tco = f(7).t("comer"), Tfin = f(7).t("y");
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: -120, z: 1.1 }, { x: 20, y: 40, z: 1.22 });
  const u = su(tr(t, Tco - 0.4, Tco + 0.3));
  e.escena(g, t, c, {
    fondo: "nb-acera-fria", fo: { desenfoque: 0.6 },
    medio: (g) => {
      k.rayosLuz(g, t, 540, 0, 0, 380, 1800, 0.45 * u);
      fig(g, t, { tipo: "hombre", ropa: { chaqueta: "#6a5a48", chaqueta2: "#4a3e30", claro: "#8a7a64" } }, 560, 1890, 1.1, { postura: "sentada", silla: false, cara: k.expresion("triste", "paz", u), pose: "se abraza", giro: 0.3, luz: 0.5 * u, semilla: 7 });
      sp.nieve(g, t, 0.7, 60);
    },
    frente: (g) => e.nieveCerca(g, t, 0.6, 10),
    bloom: 0.45,
  });
}
