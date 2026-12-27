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
import * as ca from "../s/caracter.js";
import * as eb from "../s/estoybien.js";
import * as pr from "../s/proceso.js";
const ELLA = MAMA;
const fuegos = (g, t, lista) => { for (const [x, y, t0, col] of lista) { const u = (t - t0) / 1.4; if (u < 0 || u > 1) continue; const r = 40 + 230 * k.sale(Math.min(1, u * 1.6)); g.save(); g.globalCompositeOperation = "lighter"; for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2; const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r + 60 * u * u; g.globalAlpha = (1 - u) * 0.9; g.fillStyle = col; g.beginPath(); g.arc(px, py, 7 * (1 - u * 0.6), 0, 7); g.fill(); } g.restore(); k.brillo(g, x, y, 260, "255,220,160", 0.35 * (1 - u)); } };
const muchos = (T0, n, dt) => { const L = []; for (let i = 0; i < n; i++) L.push([180 + ((i * 337) % 720), 240 + ((i * 211) % 420), T0 + i * dt, ["#ffd27a", "#ff7a9a", "#9ad8ff", "#c8ff9a"][i % 4]]); return L; };
// «La Biblia dice: “He aquí, yo hago nuevas todas las cosas”. Apocalipsis 21:5.» Barrido arriba al cielo dorado del
// amanecer: la cámara sube hacia el sol entre nubes y rayos, y se escribe en letras de luz «He aquí, yo hago nuevas todas
// las cosas» y debajo «Apocalipsis 21:5».
export const desde = (vv) => vv.frase(13).inicio;
export const entrada = "barrido-v";
const T0 = f(13).inicio, Tvi = f(13).t("he"), Tfin = f(14).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: -80, y: 360, z: 1.05 }, { x: 80, y: -200, z: 1.4 }, { curva: (x) => x });
  e.escena(g, t, c, {
    fondo: "fa-colina-alba", fo: { desenfoque: 3, oscuro: 0.45, tinte: "120,70,30", tinteAl: 0.25 },
    medio: (g) => { for (let i = 0; i < 30; i++) { const y = ((t * (140 + (i % 5) * 50) + i * 97) % 2100) - 100, x = (i * 263) % 1080 + Math.sin(t * 2 + i) * 50; k.brillo(g, x, y, 8 + (i % 3) * 6, "255,226,150", 0.8); } k.brillo(g, 540, 1350, 500 + 300 * Math.sin(t * 2.4), "255,236,180", 0.55); },
    bloom: 0.65,
  });
  e.versiculo(g, ["«He aquí, yo hago", "nuevas todas", "las cosas»"], 540, 720, 104, tr(t, Tvi - 0.1, Tvi + 2.2), { color: "#fff8e6" });
}
