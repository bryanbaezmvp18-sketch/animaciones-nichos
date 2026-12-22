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
// «o la casa mejor decorada.» Barrido a la casa cubierta de luces, renos y muñeco de nieve; las luces parpadean sin
// parar; la cámara retrocede para verla entera.
export const desde = (vv) => vv.frase(8).t("la", 3);
export const entrada = "barrido";
const T0 = f(8).t("la", 3), Tfin = f(9).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { z: 1.3, y: -60 }, { z: 1.02, y: 0 });
  e.escena(g, t, c, {
    fondo: "nv-casa-luces", fo: { desenfoque: 0 },
    medio: (g) => { sp.nieve(g, t, 0.7, 60); for (let i = 0; i < 2; i++) k.brillo(g, 270 + i * 540, 1120, 300, i ? "255,90,90" : "120,200,255", 0.3 + 0.3 * Math.sin(t * 6 + i * 2)); },
    frente: (g) => e.lucesCerca(g, t * 2, 1980, 0.9, { comba: -80 }),
    bloom: 0.6,
  });
}
