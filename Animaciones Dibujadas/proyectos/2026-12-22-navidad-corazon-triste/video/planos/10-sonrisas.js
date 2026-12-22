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
// «donde faltan las sonrisas,» Barrido a la sala de la chimenea, ahora fría y sin color: la familia sentada en el suelo,
// cada uno por su lado, sin hablar. La cámara pasa despacio de una cara a otra.
export const desde = (vv) => vv.frase(4).t("donde");
export const entrada = "barrido";
const T0 = f(4).t("donde"), Tfin = f(4).t("donde", 2);
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: -180, z: 1.15 }, { x: 160, z: 1.15 });
  e.escena(g, t, c, {
    fondo: "nv-sala-chimenea", fo: { oscuro: 0.4, tinte: "100,110,160", tinteAl: 0.4 },
    medio: (g) => {
      fig(g, t, PAPA, 200, 1890, 1.0, { cara: "triste", pose: "cara en las manos", giro: 0.3, semilla: 2 });
      fig(g, t, HIJO, 470, 1900, 0.8, { cara: "triste", pose: "abajo", semilla: 11 });
      fig(g, t, MAMA, 760, 1890, 1.0, { cara: "preocupada", pose: "se abraza", giro: -0.3, semilla: 3 });
    },
    bloom: 0.25,
  });
  al.gris(g, 0.55);
}
