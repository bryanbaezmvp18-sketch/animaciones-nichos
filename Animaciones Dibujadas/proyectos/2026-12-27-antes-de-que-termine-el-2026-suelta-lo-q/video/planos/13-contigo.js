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
// «Dios no te soltó en ningún momento de este año, y tampoco te soltará en el que viene. Lo que hoy dejas atrás no te
// define.» Barrido al mismo camino de tierra, ahora dorado: ella camina de la mano con la figura de luz de Jesús; en
// «atrás» el saco viejo queda tirado en el camino detrás de ellos mientras se alejan; la cámara los sigue.
export const desde = (vv) => vv.frase(16).inicio;
export const entrada = "barrido";
const T0 = f(16).inicio, Tat = f(17).t("atras"), Tfin = f(18).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: 120, z: 1.15 }, { x: -60, y: -40, z: 1.0 });
  const ale = su(tr(t, Tat - 0.6, Tfin));
  e.escena(g, t, c, {
    fondo: "fa-camino", fo: { tinte: "255,200,120", tinteAl: 0.35 },
    medio: (g) => {
      k.brillo(g, 540, 1100, 700, "255,214,150", 0.45);
      g.save(); g.globalAlpha = su(tr(t, Tat - 0.6, Tat)); co.saco(g, 820, 1840, 1.1, 1.3); g.restore();
      sp.luzJesus(g, t, mz(660, 600, ale), mz(1900, 1780, ale), mz(1.1, 0.95, ale), 1, { pose: "brazos abiertos" });
      fig(g, t, ELLA, mz(470, 440, ale), mz(1900, 1790, ale), mz(1.1, 0.95, ale), { cara: "feliz", pose: "de la mano der", giro: -0.3, paso: (t - T0) * 2, luz: 0.5, semilla: 3 });
    },
    bloom: 0.55,
  });
}
