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
// «donde las preocupaciones son más grandes que las celebraciones.» Barrido a la cocina de noche: el papá frente a la
// mesa; una torre de cuentas crece y crece hasta el techo, mucho más alta que el adornito de Navidad del rincón.
export const desde = (vv) => vv.frase(4).t("donde", 2);
export const entrada = "barrido";
const T0 = f(4).t("donde", 2), Tgr = f(4).t("grandes"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { y: 140, z: 1.2 }, { y: -160, z: 1.0 });
  e.escena(g, t, c, {
    fondo: "nv-cocina-cuentas",
    medio: (g) => {
      fig(g, t, PAPA, 280, 1900, 1.05, { cara: "preocupada", pose: "cara en las manos", giro: 0.4, semilla: 2 });
      de.pilaFacturas(g, t, 740, 1860, mz(120, 1150, su(tr(t, T0, Tgr + 0.3))));
      al.nubesPreocupacion(g, t, 300, 1080, su(tr(t, T0 + 0.3, T0 + 0.8)), ["Cuentas", "Renta", "Comida", "Regalos"], 0);
    },
    frente: (g) => e.velaCerca(g, t, 70, 2060, 1.2),
  });
}
