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
// «Y aunque hoy tengas motivos para llorar,» Barrido a la casa humilde: ella, sentada a la mesa junto a la vela, llora;
// le caen lágrimas; la cámara baja hacia su cara.
export const desde = (vv) => vv.frase(16).inicio;
export const entrada = "barrido";
const T0 = f(16).inicio, Tfin = f(16).t("que");
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { y: -40, z: 1.05 }, { y: -80, z: 1.2 });
  e.escena(g, t, c, {
    fondo: "nv-casa-pobre", fo: { z: 1.12 },
    medio: (g) => {
      const s = fig(g, t, MAMA, 540, 2100, 1.5, { postura: "sentada", silla: false, cara: "llora", pose: "abajo", semilla: 3 });
      [0, 0.5, 1].forEach((d, i) => vo.lagrima(g, s.ojos[i % 2][0], s.ojos[i % 2][1] + 20, s.ojos[i % 2][0] + (i % 2 ? 10 : -10), s.ojos[i % 2][1] + 280, tr(t, T0 + 0.2 + d, T0 + 0.9 + d)));
    },
    frente: (g) => e.velaCerca(g, t, 950, 2080, 1.3),
    bloom: 0.35,
  });
}
