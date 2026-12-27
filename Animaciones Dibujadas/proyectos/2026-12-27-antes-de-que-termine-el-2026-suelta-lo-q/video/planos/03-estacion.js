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
// «puertas que se cerraron y personas que se fueron sin decir adiós.» Barrido a la estación de tren de noche: ella, sola en
// el andén, levanta la mano para despedirse mientras el tren se aleja con sus luces rojas; nadie se asoma; la cámara se
// acerca a su cara.
export const desde = (vv) => vv.frase(3).t("puertas");
export const entrada = "barrido";
const T0 = f(3).t("puertas"), Tfu = f(3).t("fueron"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: 120, z: 1.04 }, { x: -20, y: 60, z: 1.22 });
  const u = su(tr(t, Tfu - 0.4, Tfu + 0.3));
  e.escena(g, t, c, {
    fondo: "fa-estacion",
    medio: (g) => {
      for (let i = 0; i < 2; i++) k.brillo(g, mz(380, 300, su(tr(t, T0, Tfin))) + i * 40, 1180, 50 * (1 - 0.5 * u), "255,60,60", 0.8 * (1 - 0.6 * u));
      fig(g, t, ELLA, 640, 1900, 1.1, { cara: k.expresion("triste", "llora", u), pose: k.poseFrente("saluda", "manos al pecho", u), giro: 0.5, semilla: 3 });
      sp.lluvia(g, t, 0.5);
    },
    bloom: 0.4,
  });
}
