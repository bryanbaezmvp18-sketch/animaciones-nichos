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
// «En el nombre de Jesús, amén.» Destello de vuelta al comedor: la familia junto a la mesa ora con las manos juntas y
// los ojos cerrados bajo una luz cálida; en «amén» se ilumina «AMÉN» en letras de luz; la cámara se acerca a la mesa.
export const desde = (vv) => vv.frase(13).inicio;
export const entrada = "destello";
const T0 = f(13).inicio, Tam = f(13).t("amen"), Tfin = v.duracion;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { z: 1.02 }, { y: 40, z: 1.14 });
  e.escena(g, t, c, {
    fondo: "nb-mesa-cena", fo: { desenfoque: 0.8 },
    medio: (g) => {
      k.luzCalida(g, 540, 1300, 600, 0.8);
      k.rayosLuz(g, t, 540, 0, 0, 500, 1600, 0.35);
      [[PAPA, 150, 1.1, 2, 0.5], [HIJO, 330, 0.78, 11, 0.5], [HIJA, 760, 0.72, 19, -0.5], [MAMA, 940, 1.05, 3, -0.5]].forEach(([P, x, s, se, gi]) => fig(g, t, P, x, 1900, s, { cara: "ora", pose: "orando", giro: gi, luz: 0.6, semilla: se }));
    },
    frente: (g) => e.velaCerca(g, t, 540, 2060, 1.2),
    bloom: 0.6,
  });
  k.palabraAnimada(g, "AMÉN", 540, 800, t, Tam - 0.05, { tam: 200 });
}
