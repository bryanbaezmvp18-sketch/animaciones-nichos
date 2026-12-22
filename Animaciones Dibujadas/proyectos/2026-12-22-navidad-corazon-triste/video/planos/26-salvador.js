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
// «un Salvador, que es CRISTO el Señor”.» Destello al cielo de la estrella: un ángel enorme aparece entre las nubes con
// las alas abiertas y anuncia la noticia; «CRISTO» en letras de luz.
export const desde = (vv) => vv.frase(13).t("un");
export const entrada = "destello";
const T0 = f(13).t("un"), Tcr = f(13).t("cristo"), Tfin = f(14).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { y: 80, z: 1.1 }, { y: -20, z: 1.22 });
  const u = su(tr(t, T0, T0 + 0.6));
  e.escena(g, t, c, {
    fondo: "nv-cielo-estrella",
    medio: (g) => { k.brillo(g, 540, 1300, 700, "255,226,150", 0.6 * u); fig(g, t, n.ANGEL, 540, 2000 - 40 * Math.sin(t * 1.5), 1.25, { cara: "feliz", pose: "brazos abiertos", luz: 0.8 }); },
    frente: (g) => e.nieveCerca(g, t, 0.4, 10),
    bloom: 0.7,
  });
  k.palabraAnimada(g, "CRISTO", 540, 820, t, Tcr - 0.05, { tam: 180 });
}
