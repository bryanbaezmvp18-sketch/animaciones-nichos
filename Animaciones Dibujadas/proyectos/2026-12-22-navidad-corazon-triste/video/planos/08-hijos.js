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
// «y por quienes no tienen nada que ofrecerles a sus hijos.» Barrido a la casa humilde con una sola vela: una mamá se
// arrodilla frente a sus hijos con las manos vacías; los niños la miran; la cámara baja despacio.
export const desde = (vv) => vv.frase(3).t("y");
export const entrada = "barrido";
const T0 = f(3).t("y"), Tna = f(3).t("nada"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { y: -40, z: 1.04 }, { y: 120, z: 1.18 });
  const u = su(tr(t, Tna - 0.3, Tna + 0.4));
  e.escena(g, t, c, {
    fondo: "nv-casa-pobre",
    medio: (g) => {
      fig(g, t, HIJO, 760, 1890, 0.8, { cara: "triste", pose: "abajo", giro: -0.4, semilla: 11 });
      fig(g, t, HIJA, 930, 1900, 0.7, { cara: "triste", pose: "abajo", giro: -0.4, semilla: 19 });
      fig(g, t, MAMA, 380, 1890, 1.1, { postura: "arrodillada", cara: k.expresion("triste", "llora", u), pose: k.poseFrente("abajo", "mano extendida", u), giro: 0.4, semilla: 3 });
    },
    frente: (g) => e.velaCerca(g, t, 80, 2060, 1.2),
  });
}
