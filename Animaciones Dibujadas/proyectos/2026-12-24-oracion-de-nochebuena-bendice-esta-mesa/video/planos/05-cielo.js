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
// «Y te pedimos también por los que ya no están: abrázalos en tu cielo.» Barrido arriba al cielo sobre las nubes: el
// abuelo, hecho de luz, sonríe en lo alto de las nubes; en «abrázalos» la figura de luz de Jesús llega y lo abraza;
// la cámara sube con ellos.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "barrido-v";
const T0 = f(6).inicio, Tab = f(6).t("abrazalos"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { y: 260, z: 1.05 }, { y: -80, z: 1.2 });
  const u = su(tr(t, Tab - 0.4, Tab + 0.5)), a = su(tr(t, T0, T0 + 0.8));
  e.escena(g, t, c, {
    fondo: "nb-cielo", fo: { desenfoque: 0 },
    medio: (g) => {
      k.brillo(g, 540, 1250, 600, "255,226,160", 0.5 * a);
      sp.luzJesus(g, t, mz(820, 600, u), 1800, 1.25, u, { pose: "brazos abiertos" });
      g.save(); g.globalAlpha = a;
      fig(g, t, ABUELO, 480, 1800, 1.15, { cara: k.expresion("sonrie", "paz", u), pose: k.poseFrente("abajo", "manos al pecho", u), luz: 0.8, semilla: 4 });
      g.restore();
    },
    frente: (g) => { for (let i = 0; i < 3; i++) k.brillo(g, (i * 420 + t * 40) % 1300 - 100, 1950, 260, "255,255,255", 0.35); },
    bloom: 0.7,
  });
}
