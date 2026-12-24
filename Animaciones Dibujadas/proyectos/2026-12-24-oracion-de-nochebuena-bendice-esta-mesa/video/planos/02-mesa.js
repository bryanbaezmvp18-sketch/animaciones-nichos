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
// «toma la mano de los tuyos y haz esta oración. Señor, esta noche nos reunimos alrededor de esta mesa.» Destello al
// comedor de la cena de Nochebuena: la familia, a los dos lados de la mesa servida, se toma de las manos; en «Señor»
// cierran los ojos y oran; en «reunimos» la cámara se aleja para ver la mesa entera.
export const desde = (vv) => vv.frase(2).t("toma");
export const entrada = "destello";
const T0 = f(2).t("toma"), Tse = f(3).inicio, Tre = f(3).t("reunimos"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  const ida = e.cam(t, T0, Tse, { x: -60, z: 1.22 }, { x: 40, z: 1.18 });
  const w = su(tr(t, Tre - 0.3, Tfin - 0.2)), c = { x: ida.x * (1 - w), y: 40 * w, z: mz(ida.z, 1.02, w) };
  const ora = su(tr(t, Tse - 0.2, Tse + 0.4));
  const cara = ora > 0.5 ? "ora" : "sonrie", pose = k.poseFrente("mano extendida", "orando", ora);
  e.escena(g, t, c, {
    fondo: "nb-mesa-cena", fo: { desenfoque: 0.8 },
    medio: (g) => {
      k.luzCalida(g, 540, 1300, 520, 0.5 + 0.3 * ora);
      fig(g, t, PAPA, 150, 1900, 1.1, { cara, pose, giro: 0.5, luz: 0.4 * ora, semilla: 2 });
      fig(g, t, HIJO, 330, 1910, 0.78, { cara, pose, giro: 0.5, luz: 0.4 * ora, semilla: 11 });
      fig(g, t, HIJA, 760, 1910, 0.72, { cara, pose, giro: -0.5, luz: 0.4 * ora, semilla: 19 });
      fig(g, t, MAMA, 940, 1900, 1.05, { cara, pose, giro: -0.5, luz: 0.4 * ora, semilla: 3 });
    },
    frente: (g) => e.velaCerca(g, t, 540, 2060, 1.2),
    bloom: 0.5,
  });
}
