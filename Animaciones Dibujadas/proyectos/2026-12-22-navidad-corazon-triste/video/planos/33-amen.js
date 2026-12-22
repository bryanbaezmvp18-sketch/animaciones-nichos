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
// «Amén.» Zoom al pueblo visto desde el cielo: la cámara sube hacia la estrella, que se vuelve un corazón de luz;
// «AMÉN» en letras de luz.
export const desde = (vv) => vv.frase(18).t("abandona") + 0.25;
export const entrada = "zoom";
const T0 = f(18).t("abandona") + 0.25, Tam = f(19).inicio, Tfin = v.duracion;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { y: 120, z: 1.2 }, { y: -160, z: 1.05 });
  e.escena(g, t, c, {
    fondo: "nv-pueblo-aereo", fo: { desenfoque: 0 },
    medio: (g) => n.estrellaCorazon(g, t, 690, 420, 50, su(tr(t, Tam - 0.4, Tam + 0.3))),
    frente: (g) => e.nieveCerca(g, t, 0.6, 10),
    bloom: 0.65,
  });
  k.palabraAnimada(g, "AMÉN", 540, 800, t, Tam - 0.05, { tam: 190 });
}
