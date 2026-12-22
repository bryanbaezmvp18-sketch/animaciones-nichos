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
// «“Porque os ha nacido hoy, en la ciudad de David,» Zoom: la cámara vuela de noche sobre la pequeña ciudad de Belén,
// desde la colina, hacia el establo iluminado bajo la estrella.
export const desde = (vv) => vv.frase(13).inicio;
export const entrada = "zoom";
const T0 = f(13).inicio, Tfin = f(13).t("un");
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { y: -200, z: 1.0 }, { y: 120, z: 1.4 });
  e.escena(g, t, c, {
    fondo: "nv-belen-colina", fo: { desenfoque: 0 },
    medio: (g) => k.brillo(g, 540, 1200, 400, "255,214,140", 0.4 + 0.2 * Math.sin(t * 2)),
    frente: (g) => e.nieveCerca(g, t, 0.3, 8),
    bloom: 0.6,
  });
}
