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
// «Está en el amor de Dios, que nunca nos abandona.» Destello a la sala de la chimenea, cálida otra vez: toda la familia
// junta y abrazada, y la figura de luz de Jesús los envuelve con los brazos abiertos; corazones que suben; la cámara se
// aleja despacio.
export const desde = (vv) => vv.frase(18).inicio;
export const entrada = "destello";
const T0 = f(18).inicio, Tfin = f(18).t("abandona") + 0.25;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { z: 1.2 }, { z: 1.0 });
  const u = su(tr(t, T0, T0 + 0.8));
  e.escena(g, t, c, {
    fondo: "nv-sala-chimenea",
    medio: (g) => {
      sp.luzJesus(g, t, 540, 1820, 1.45, u, { pose: "brazos abiertos" });
      [[ABUELA, 170, 0.95, 5], [PAPA, 360, 1.05, 2], [HIJA, 540, 0.75, 19], [MAMA, 720, 1.0, 3], [HIJO, 900, 0.8, 11]].forEach(([P, x, s, se]) => fig(g, t, P, x, 1900, s, { cara: "feliz", pose: "manos al pecho", giro: (540 - x) / 900, luz: 0.6 * u, semilla: se }));
      if (fa.corazonesSuben) fa.corazonesSuben(g, t, 540, 1300, su(tr(t, T0 + 0.5, Tfin)));
    },
    frente: (g) => e.lucesCerca(g, t, 120, 0.9),
    bloom: 0.6,
  });
}
