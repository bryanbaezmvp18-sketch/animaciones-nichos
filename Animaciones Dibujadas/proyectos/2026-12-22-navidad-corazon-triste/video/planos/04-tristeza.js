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
// «que hoy tienen el corazón lleno de tristeza.» Zoom a la ventana nevada de noche: una abuela mira afuera, triste; en
// su pecho, un corazón agrietado que late despacio; afuera nieva.
export const desde = (vv) => vv.frase(1).t("que");
export const entrada = "zoom";
const T0 = f(1).t("que"), Tco = f(1).t("corazon"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: -40, y: -60, z: 1.0 }, { x: 0, y: 40, z: 1.16 });
  const u = su(tr(t, Tco - 0.3, Tco + 0.4));
  e.escena(g, t, c, {
    fondo: "nv-ventana-noche",
    medio: (g) => {
      const s = fig(g, t, ABUELA, 470, 2300, 1.6, { cara: k.expresion("preocupada", "triste", u), pose: "manos al pecho", giro: 0.3, semilla: 5 });
      co.corazon(g, t, s.pecho[0], s.pecho[1] + 20, 110, { grietas: 1, brillo: 0.3, al: u });
    },
    frente: (g) => e.nieveCerca(g, t, 0.35, 8, 0.6),
  });
}
