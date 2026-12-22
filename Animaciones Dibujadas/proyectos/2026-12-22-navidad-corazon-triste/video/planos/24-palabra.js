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
// «Pero recuerda lo que dice la palabra de Dios:» Destello a la Biblia abierta junto a la vela: sus páginas se
// iluminan; la cámara se acerca deslizándose por encima.
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "destello";
const T0 = f(12).inicio, Tfin = f(13).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { y: 120, z: 1.0 }, { y: 0, z: 1.3 });
  e.escena(g, t, c, {
    fondo: "nv-biblia-vela", fo: { desenfoque: 0 },
    medio: (g) => k.brillo(g, 440, 1280, 520, "255,214,140", 0.7 * su(tr(t, T0, T0 + 1))),
    frente: (g) => e.lucesCerca(g, t, 1990, 0.6, { comba: -80 }),
    bloom: 0.6,
  });
}
