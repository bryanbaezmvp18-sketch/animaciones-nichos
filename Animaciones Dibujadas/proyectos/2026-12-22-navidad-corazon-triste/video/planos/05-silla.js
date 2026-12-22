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
// «Por quienes tienen una silla vacía en su mesa,» Barrido al comedor de la cena de Navidad: el papá y su hija, de pie
// junto a la mesa servida, miran en silencio la silla vacía de delante, sobre la que cae una luz suave.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "barrido";
const T0 = f(2).inicio, Tsi = f(2).t("silla"), Tfin = f(2).t("por", 2);
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: -80, z: 1.04 }, { x: 90, y: 40, z: 1.16 });
  const u = su(tr(t, Tsi - 0.2, Tsi + 0.5));
  e.escena(g, t, c, {
    fondo: "nv-comedor-cena",
    medio: (g) => {
      fig(g, t, PAPA, 200, 1890, 1.05, { cara: "triste", pose: "abajo", giro: 0.5, semilla: 2 });
      fig(g, t, HIJA, 380, 1900, 0.8, { cara: "triste", pose: "abajo", giro: 0.5, semilla: 19 });
      k.rayosLuz(g, t, 760, 900, 0, 260, 1000, 0.5 * u);
      k.luzCalida(g, 760, 1550, 360, 0.6 * u);
      sp.silla(g, 760, 1900, 1.2);
    },
    frente: (g) => e.lucesCerca(g, t, 110, 0.7),
  });
}
