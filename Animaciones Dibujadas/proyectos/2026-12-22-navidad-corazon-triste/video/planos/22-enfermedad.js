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
// «enfrentaste una enfermedad» Barrido a la ventana del hospital: él, de pie, con la bata, se lleva la mano a la cabeza
// preocupado; la doctora llega con su carpeta.
export const desde = (vv) => vv.frase(11).t("enfrentaste");
export const entrada = "barrido";
const T0 = f(11).t("enfrentaste"), Tfin = f(11).t("o");
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: 200, y: -60, z: 1.25 }, { x: 80, y: -20, z: 1.35 });
  e.escena(g, t, c, {
    fondo: "nv-hospital",
    medio: (g) => {
      fig(g, t, { tipo: "medico" }, mz(1050, 860, su(tr(t, T0, Tfin))), 1880, 1.0, { cara: "neutra", pose: "sostiene", giro: -0.5, paso: (t - T0) * 3, semilla: 8 });
      fig(g, t, { tipo: "hombre", ropa: { chaqueta: "#8ab4d8", chaqueta2: "#5a84a8", claro: "#b8d4ec" } }, 460, 1880, 1.1, { cara: "preocupada", pose: "cara en las manos", giro: 0.3, semilla: 2 });
    },
  });
}
