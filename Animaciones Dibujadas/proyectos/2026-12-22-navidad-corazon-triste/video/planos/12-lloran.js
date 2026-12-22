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
// «Y a esas personas que hoy lloran en silencio,» Zoom a la ventana nevada: la mamá, sola, llora en silencio y se seca
// las lágrimas; la cámara se acerca a su cara.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "zoom";
const T0 = f(5).inicio, Tfin = f(5).t("abrazalas");
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: 0, y: 0, z: 1.0 }, { x: 0, y: -40, z: 1.25 });
  e.escena(g, t, c, {
    fondo: "nv-ventana-noche", fo: { z: 1.15 },
    medio: (g) => {
      const s = fig(g, t, MAMA, 540, 2100, 1.45, { postura: "sentada", silla: false, cara: "llora", pose: "seca lágrima", semilla: 3 });
      vo.lagrima(g, s.ojos[1][0], s.ojos[1][1] + 20, s.ojos[1][0] + 10, s.ojos[1][1] + 260, tr(t, T0 + 0.5, T0 + 1.3));
    },
    frente: (g) => e.nieveCerca(g, t, 0.3, 8, 0.6),
  });
}
