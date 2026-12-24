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
// «Gracias por cada persona que hoy está sentada aquí.» Barrido a la sala de fiesta: uno por uno van entrando y se
// sientan en el sofá la abuela, el papá, la hija y el hijo, cada uno con un brillo al llegar; confeti en el aire.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido";
const T0 = f(5).inicio, Tca = f(5).t("cada"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: 140, z: 1.15 }, { x: -60, z: 1.04 });
  const L = [[ABUELA, 230, 1.0, 5], [PAPA, 440, 1.08, 2], [HIJA, 640, 0.78, 19], [HIJO, 840, 0.82, 11]];
  e.escena(g, t, c, {
    fondo: "nb-sala-fiesta", fo: { desenfoque: 0.6 },
    medio: (g) => {
      L.forEach(([P, x, s, se], i) => {
        const u = k.entra(tr(t, Tca - 0.3 + i * 0.35, Tca + 0.05 + i * 0.35));
        if (u <= 0) return;
        g.save(); g.globalAlpha = u; g.translate(0, 120 * (1 - u));
        fig(g, t, P, x, 1880, s, { cara: "feliz", pose: "manos al pecho", giro: (540 - x) / 900, semilla: se });
        g.restore();
        k.brillo(g, x, 1500, 200, "255,226,160", 0.6 * Math.max(0, 1 - Math.abs(u - 0.6) * 3));
      });
      fa.confeti(g, t, 0, 0, 1080, 1700, 0.6, T0);
    },
    frente: (g) => e.lucesCerca(g, t, 120, 0.8),
    bloom: 0.5,
  });
}
