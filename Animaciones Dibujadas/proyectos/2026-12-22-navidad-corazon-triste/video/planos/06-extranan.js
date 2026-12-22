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
// «por quienes extrañan a alguien que ya no está,» Fundido a la sala de la chimenea: un abuelo mira el portarretratos
// con la foto de su esposa; se le escapa una lágrima; la cámara se acerca.
export const desde = (vv) => vv.frase(2).t("por", 2);
export const entrada = "fundido";
const T0 = f(2).t("por", 2), Tfin = f(3).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: -60, z: 1.04 }, { x: 40, y: 60, z: 1.24 });
  const u = su(tr(t, T0 + 0.8, Tfin - 0.2));
  e.escena(g, t, c, {
    fondo: "nv-sala-chimenea", fo: { oscuro: 0.15 },
    medio: (g) => {
      const s = fig(g, t, ABUELO, 520, 1900, 1.15, { cara: k.expresion("triste", "llora", u), pose: "sostiene", giro: 0.2, luz: 0.4, semilla: 4 });
      const [hx, hy] = [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
      k.objeto(g, "foto-marco", hx, hy + 30, 0.9);
      vo.lagrima(g, s.ojos[0][0], s.ojos[0][1] + 20, s.ojos[0][0] - 8, s.ojos[0][1] + 220, tr(t, T0 + 0.9, T0 + 1.6));
    },
    frente: (g) => e.velaCerca(g, t, 990, 2020, 1.2),
  });
}
