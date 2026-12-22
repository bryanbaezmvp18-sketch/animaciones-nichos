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
// «abrázalas con tu infinito amor. Amén.» Destello: en la misma ventana, que ahora se llena de luz cálida, la figura de
// luz de Jesús la abraza; ella cierra los ojos en paz; un corazón de luz se enciende en su pecho; la cámara gira.
export const desde = (vv) => vv.frase(5).t("abrazalas");
export const entrada = "destello";
const T0 = f(5).t("abrazalas"), Tam = f(5).t("amor"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: 120, z: 1.18 }, { x: -100, z: 1.04 });
  const u = su(tr(t, T0, T0 + 0.7)), w2 = su(tr(t, Tam - 0.2, Tam + 0.4));
  e.escena(g, t, c, {
    fondo: "nv-ventana-noche", fo: { tinte: "255,190,120", tinteAl: 0.35 * u },
    medio: (g) => {
      k.brillo(g, 540, 1200, 900, "255,214,150", 0.5 * u);
      sp.luzJesus(g, t, 560, 1890, 1.2, u, { pose: "brazos abiertos" });
      const s = fig(g, t, MAMA, 520, 1900, 1.1, { cara: k.expresion("llora", "paz", u), pose: "manos al pecho", luz: 0.7 * u, semilla: 3 });
      sp.corazonLuz(g, s.pecho[0], s.pecho[1], 60, { al: w2 });
    },
    frente: (g) => e.lucesCerca(g, t, 130, 0.8 * u),
    bloom: 0.6,
  });
}
