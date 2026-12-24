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
// «y a los que pasan esta noche solos.» Fundido al cuartito: una abuelita sentada sola junto a su mesita con una sola
// vela mira por la ventana los fuegos de otras casas; en «solos» la vela crece y una luz cálida la envuelve.
export const desde = (vv) => vv.frase(7).t("y");
export const entrada = "fundido";
const T0 = f(7).t("y"), Tso = f(7).t("solos"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: 80, z: 1.08 }, { x: -20, y: 30, z: 1.2 });
  const u = su(tr(t, Tso - 0.3, Tso + 0.4));
  e.escena(g, t, c, {
    fondo: "nb-solo", fo: { desenfoque: 0.6, tinte: "255,180,110", tinteAl: 0.3 * u },
    medio: (g) => {
      k.luzCalida(g, 640, 1450, 300 + 300 * u, 0.4 + 0.4 * u);
      fig(g, t, ABUELA, 520, 1890, 1.15, { postura: "sentada", silla: false, cara: k.expresion("triste", "paz", u), pose: "manos al pecho", giro: 0.4, luz: 0.5 * u, semilla: 5 });
    },
    frente: (g) => e.velaCerca(g, t, 900, 2050, 1.2),
    bloom: 0.5,
  });
}
