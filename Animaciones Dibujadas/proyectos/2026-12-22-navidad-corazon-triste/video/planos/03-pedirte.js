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
// «quiero pedirte por aquellas personas» Destello: bajo el cielo con la gran estrella, una mamá de rodillas sobre la
// colina ora con las manos juntas; la cámara se acerca despacio desde atrás de una vela.
export const desde = (vv) => vv.frase(1).t("quiero");
export const entrada = "destello";
const T0 = f(1).t("quiero"), Tfin = f(1).t("que");
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: 60, z: 1.0 }, { x: -20, z: 1.14 });
  e.escena(g, t, c, {
    fondo: "nv-cielo-estrella", fo: { desenfoque: 0.8 },
    medio: (g) => { k.rayosLuz(g, t, 600, 400, 0, 600, 1500, 0.4); fig(g, t, MAMA, 540, 1900, 1.15, { postura: "arrodillada", cara: "ora arriba", pose: "orando", luz: 0.7, semilla: 3 }); },
    frente: (g) => e.velaCerca(g, t, 120, 1980, 1.3),
    bloom: 0.55,
  });
}
