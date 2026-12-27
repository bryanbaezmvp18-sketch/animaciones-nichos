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
// «Señor, hoy pongo en tus manos todo lo que me lastimó.» Destello a la cima de la colina al amanecer: ella de rodillas
// levanta las manos al cielo; en «manos» bajan del sol dos manos de luz enormes que la reciben; la cámara se aleja.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "destello";
const T0 = f(7).inicio, Tma = f(7).t("manos"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { y: 60, z: 1.25 }, { y: -40, z: 1.02 });
  const u = su(tr(t, Tma - 0.5, Tma + 0.4));
  e.escena(g, t, c, {
    fondo: "fa-colina-alba", fo: { desenfoque: 0.4 },
    medio: (g) => {
      k.brillo(g, 540, 900, 500, "255,226,150", 0.4 + 0.3 * u);
      sm.manoLuz(g, mz(300, 400, u), mz(600, 1200, u), 1.6, 0.4, u);
      sm.manoLuz(g, mz(780, 680, u), mz(600, 1200, u), 1.6, -0.4, u);
      fig(g, t, ELLA, 540, 1900, 1.15, { postura: "arrodillada", cara: "ora arriba", pose: "manos al cielo", luz: 0.6 * u, semilla: 3 });
    },
    frente: (g) => { for (let i = 0; i < 5; i++) k.brillo(g, (i * 260 + t * 30) % 1200 - 60, 1960, 160, "255,236,180", 0.25); },
    bloom: 0.6,
  });
}
