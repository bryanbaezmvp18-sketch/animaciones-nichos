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
// «Padre amado, visita esos hogares» Destello al pueblo visto desde el cielo: la cámara baja siguiendo el rayo de luz
// que cae de la estrella sobre las casas nevadas; las ventanas se encienden.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "destello";
const T0 = f(4).inicio, Tho = f(4).t("hogares"), Tfin = f(4).t("donde");
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { y: -420, x: 80, z: 1.05 }, { y: 260, x: -40, z: 1.35 });
  const u = su(tr(t, Tho - 0.4, Tho + 0.4));
  e.escena(g, t, c, {
    fondo: "nv-pueblo-aereo", fo: { desenfoque: 0 },
    medio: (g) => { k.brillo(g, 470, 1420, 420, "255,214,130", 0.4 + 0.5 * u); sp.nieve(g, t, 0.7, 60); },
    frente: (g) => e.nieveCerca(g, t, 0.9, 14),
    bloom: 0.6,
  });
}
