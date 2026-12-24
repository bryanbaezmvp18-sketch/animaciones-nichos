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
// «¡Espera! Antes de cenar esta Nochebuena,» Desde el fotograma 0 estallan fuegos artificiales sobre la casa familiar en
// Nochebuena y la cámara baja deprisa del cielo hasta su ventana iluminada.
export const desde = () => 0;
export const entrada = "corte";
const Tfin = f(2).t("toma");
const fuegos = (g, t, lista) => { for (const [x, y, t0, col] of lista) { const u = (t - t0) / 1.4; if (u < 0 || u > 1) continue; const r = 40 + 230 * k.sale(Math.min(1, u * 1.6)); g.save(); g.globalCompositeOperation = "lighter"; for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2; const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r + 60 * u * u; g.globalAlpha = (1 - u) * 0.9; g.fillStyle = col; g.beginPath(); g.arc(px, py, 7 * (1 - u * 0.6), 0, 7); g.fill(); } g.restore(); k.brillo(g, x, y, 260, "255,220,160", 0.35 * (1 - u)); } };
export function dibuja(g, t) {
  const c = e.cam(t, 0, Tfin, { y: -480, z: 1.0 }, { y: 120, x: 40, z: 1.38 }, { curva: k.entra });
  e.escena(g, t, c, {
    fondo: "nb-casa-noche", fo: { desenfoque: 0 },
    medio: (g) => { fuegos(g, t, [[300, 380, -0.3, "#ffd27a"], [780, 300, 0.2, "#ff7a9a"], [540, 520, 0.9, "#9ad8ff"], [250, 600, 1.5, "#c8ff9a"]]); k.brillo(g, 540, 1150, 380, "255,200,120", 0.35); },
    frente: (g) => e.lucesCerca(g, t, 130, 0.8),
    bloom: 0.6,
  });
}
