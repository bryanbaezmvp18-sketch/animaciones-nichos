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
// «Señor, en esta Navidad,» Desde el fotograma 0 la cámara baja deprisa desde el cielo estrellado, entre copos de nieve
// muy cerca, por la calle nevada en Nochebuena hasta el gran árbol encendido de la plaza.
export const desde = () => 0;
export const entrada = "corte";
const Tfin = f(1).t("antes");
export function dibuja(g, t) {
  const c = e.cam(t, 0, Tfin, { y: -520, z: 1.0 }, { y: 120, z: 1.32 }, { curva: k.entra });
  e.escena(g, t, c, {
    fondo: "nv-calle-nochebuena", fo: { desenfoque: 0 },
    medio: (g) => { k.brillo(g, 540, 1180, 420, "255,214,140", 0.35 + 0.15 * Math.sin(t * 3)); sp.nieve(g, t, 0.9, 80); },
    frente: (g) => e.nieveCerca(g, t, 1, 18, 1.4),
    bloom: 0.55,
  });
}
