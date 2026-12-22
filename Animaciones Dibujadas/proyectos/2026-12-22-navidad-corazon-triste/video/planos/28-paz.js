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
// «Que esta Navidad no te falte lo más importante: la paz de Dios en tu corazón.» Barrido a la calle nevada de
// Nochebuena: la mamá, de pie frente al gran árbol, se lleva las manos al pecho; en «paz» baja una paloma de luz y en
// su corazón se enciende un corazón de luz; la cámara la rodea despacio.
export const desde = (vv) => vv.frase(15).inicio;
export const entrada = "barrido";
const T0 = f(15).inicio, Tpa = f(15).t("paz"), Tfin = f(16).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: 140, y: 120, z: 1.08 }, { x: -40, y: 160, z: 1.25 });
  const u = su(tr(t, Tpa - 0.5, Tpa + 0.4));
  e.escena(g, t, c, {
    fondo: "nv-calle-nochebuena",
    medio: (g) => {
      const s = fig(g, t, MAMA, 540, 1900, 1.15, { cara: k.expresion("neutra", "paz", u), pose: "manos al pecho", luz: 0.6 * u, semilla: 3 });
      sp.paloma(g, t, mz(900, 600, u), mz(700, 1050, u), 1.1, su(tr(t, Tpa - 1, Tpa - 0.5)));
      sp.corazonLuz(g, s.pecho[0], s.pecho[1], 60, { al: u });
      sp.nieve(g, t, 0.6, 50);
    },
    frente: (g) => e.nieveCerca(g, t, 0.8, 12),
    bloom: 0.55,
  });
}
