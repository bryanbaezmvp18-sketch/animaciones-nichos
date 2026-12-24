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
// «Que en esta mesa nunca falte el amor, ni el perdón, ni la alegría.» Destello al comedor: la familia junto a la mesa;
// en «amor» suben corazones de la mesa; en «perdón» el papá abraza al hijo; en «alegría» todos levantan los brazos.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "destello";
const T0 = f(8).inicio, Tam = f(8).t("amor"), Tpe = f(8).t("perdon"), Tal = f(8).t("alegria"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: 60, z: 1.04 }, { x: -40, y: 30, z: 1.16 });
  const p = su(tr(t, Tpe - 0.3, Tpe + 0.3)), a = su(tr(t, Tal - 0.3, Tal + 0.3));
  e.escena(g, t, c, {
    fondo: "nb-mesa-cena", fo: { desenfoque: 0.8 },
    medio: (g) => {
      fa.corazonesSuben(g, t, 540, 1350, su(tr(t, Tam - 0.3, Tfin)));
      fig(g, t, PAPA, mz(150, 230, p), 1900, 1.1, { cara: "feliz", pose: k.poseFrente(k.poseFrente("manos al pecho", "brazos abiertos", p), "manos al cielo", a), giro: 0.5, semilla: 2 });
      fig(g, t, HIJO, mz(330, 300, p), 1910, 0.78, { cara: "feliz", pose: k.poseFrente(k.poseFrente("manos al pecho", "brazos abiertos", p), "manos al cielo", a), giro: -0.3, semilla: 11 });
      fig(g, t, HIJA, 760, 1910, 0.72, { cara: "feliz", pose: k.poseFrente("manos al pecho", "manos al cielo", a), giro: -0.5, semilla: 19 });
      fig(g, t, MAMA, 940, 1900, 1.05, { cara: "feliz", pose: k.poseFrente("manos al pecho", "manos al cielo", a), giro: -0.5, semilla: 3 });
    },
    frente: (g) => e.lucesCerca(g, t, 120, 0.8),
    bloom: 0.5,
  });
}
