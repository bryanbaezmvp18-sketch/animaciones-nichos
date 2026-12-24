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
// «Bendice esta mesa, Señor, y bendice este hogar. Feliz Nochebuena.» Zoom a la casa familiar de noche: en «bendice»
// baja del cielo un rayo de luz dorada sobre la casa y sus ventanas brillan más; en «Feliz» estallan fuegos artificiales;
// la cámara se aleja para ver la casa entera.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "zoom";
const T0 = f(11).inicio, Tho = f(11).t("hogar"), Tfe = f(12).inicio, Tfin = f(13).inicio;
const fuegos = (g, t, lista) => { for (const [x, y, t0, col] of lista) { const u = (t - t0) / 1.4; if (u < 0 || u > 1) continue; const r = 40 + 230 * k.sale(Math.min(1, u * 1.6)); g.save(); g.globalCompositeOperation = "lighter"; for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2; const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r + 60 * u * u; g.globalAlpha = (1 - u) * 0.9; g.fillStyle = col; g.beginPath(); g.arc(px, py, 7 * (1 - u * 0.6), 0, 7); g.fill(); } g.restore(); k.brillo(g, x, y, 260, "255,220,160", 0.35 * (1 - u)); } };
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { y: 120, z: 1.3 }, { y: -80, z: 1.02 });
  const u = su(tr(t, T0, Tho + 0.3));
  e.escena(g, t, c, {
    fondo: "nb-casa-noche", fo: { desenfoque: 0 },
    medio: (g) => {
      k.rayosLuz(g, t, 540, 0, 0, 420, 1200, 0.5 * u);
      k.brillo(g, 520, 1100, 420, "255,214,130", 0.3 + 0.4 * u);
      fuegos(g, t, [[280, 420, Tfe - 0.1, "#ffd27a"], [800, 340, Tfe + 0.2, "#ff7a9a"], [540, 260, Tfe + 0.5, "#9ad8ff"], [700, 560, Tfe + 0.9, "#c8ff9a"]]);
    },
    frente: (g) => e.lucesCerca(g, t, 130, 0.8),
    bloom: 0.65,
  });
}
