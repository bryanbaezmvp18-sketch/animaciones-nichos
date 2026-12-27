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
// (Música, sin voz.) Barrido a la sala de fiesta: toda la familia salta de alegría con los brazos al cielo, cae confeti
// y se escribe en grande «¡Feliz Nochebuena!»; la cámara se aleja despacio.
export const desde = (vv) => vv.frase(13).t("amen") + 9.2;
export const entrada = "barrido";
const T0 = f(13).t("amen") + 9.2, Tfin = T0 + 6;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { y: 40, z: 1.2 }, { y: -20, z: 1.02 });
  e.escena(g, t, c, {
    fondo: "nb-sala-fiesta", fo: { desenfoque: 0.8 },
    medio: (g) => {
      [[ABUELA, 200, 0.95, 5], [MAMA, 400, 1.02, 3], [HIJA, 560, 0.74, 19], [PAPA, 720, 1.08, 2], [HIJO, 900, 0.8, 11]].forEach(([P, x, s, se]) => fig(g, t, P, x, 1900 - Math.abs(Math.sin(t * 6 + x)) * 40, s, { cara: "feliz", pose: "manos al cielo", giro: (540 - x) / 900, semilla: se }));
      fa.confeti(g, t, 0, 0, 1080, 1700, 1, T0);
    },
    frente: (g) => e.lucesCerca(g, t, 1990, 0.7, { comba: -80 }),
    bloom: 0.55,
  });
  e.versiculo(g, ["¡Feliz", "Nochebuena!"], 540, 760, 150, tr(t, T0 + 0.3, T0 + 1.3), { color: "#ffe6a0" });
}
