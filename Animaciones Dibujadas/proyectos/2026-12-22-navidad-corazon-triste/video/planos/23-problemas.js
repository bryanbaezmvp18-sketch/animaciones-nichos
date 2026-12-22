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
// «o estás luchando con problemas que nadie conoce.» Barrido a la calle de noche con lluvia: él camina cargando un saco
// pesado al hombro; nadie lo ve.
export const desde = (vv) => vv.frase(11).t("o");
export const entrada = "barrido";
const T0 = f(11).t("o"), Tfin = f(12).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: -120, z: 1.12 }, { x: 100, z: 1.05 });
  e.escena(g, t, c, {
    fondo: "nv-calle-lluvia",
    medio: (g) => {
      const yc = 1880 - k.altoCabeza("hombre") * 1.1;
      co.saco(g, 690, yc + 220, 1.5, 0.25 + Math.sin(t * 3) * 0.04);
      fig(g, t, PAPA, 520, 1880, 1.1, { cara: "cansada", pose: "abajo", giro: 0.35, paso: (t - T0) * 2.5, semilla: 2 });
      sp.lluvia(g, t, 1);
    },
    frente: (g) => e.lucesCerca(g, t, 120, 0.5),
    bloom: 0.4,
  });
}
