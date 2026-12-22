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
// «antes de pedirte regalos o bendiciones,» Barrido al árbol grande de la sala: la cámara baja por el árbol de la
// estrella a los regalos, que se iluminan uno a uno; luces de colores desenfocadas delante.
export const desde = (vv) => vv.frase(1).t("antes");
export const entrada = "barrido";
const T0 = f(1).t("antes"), Treg = f(1).t("regalos"), Tfin = f(1).t("quiero");
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { y: -380, x: -40, z: 1.3 }, { y: 260, x: -120, z: 1.2 });
  e.escena(g, t, c, {
    fondo: "nv-arbol-grande", fo: { desenfoque: 0 },
    medio: (g) => { const u = su(tr(t, Treg - 0.2, Treg + 0.5)); k.brillo(g, 300, 1520, 460, "255,214,140", 0.7 * u); },
    frente: (g) => e.lucesCerca(g, t, 120, 1),
  });
}
