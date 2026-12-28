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
const EL = { tipo: "hombre", ropa: { chaqueta: "#3a6ac0", chaqueta2: "#24488a", claro: "#6a94e0" } };
const linterna = (g, t, x, y, s, al = 1) => { g.save(); g.globalAlpha = al; g.translate(x, y); g.scale(s, s); k.brillo(g, 0, 0, 90, "255,190,110", 0.7); g.fillStyle = "#ffcf7a"; k.redondo(g, -26, -34, 52, 68, 14); g.fill(); g.fillStyle = "#fff2c8"; k.redondo(g, -14, -22, 28, 44, 10); g.fill(); g.restore(); };
// «Así que no te rindas. Si crees que este mensaje era para ti, escribe “Amén”.» Barrido a la cumbre al amanecer: él
// termina de subir la roca y se pone de pie en lo más alto; en «rindas» levanta los brazos al cielo y sale el sol; en
// «Amén» se escribe «AMÉN» en letras de luz; la cámara gira alrededor y se aleja.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "barrido";
const T0 = f(10).inicio, Tri = f(10).t("rindas"), Tam = f(11).t("amen"), Tfin = v.duracion;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: -100, y: 80, z: 1.35 }, { x: 80, y: -40, z: 1.05 });
  const sube = su(tr(t, T0, Tri)), u = su(tr(t, Tri - 0.2, Tri + 0.5));
  e.escena(g, t, c, {
    fondo: "dg-cumbre", fo: { desenfoque: 0.3 },
    medio: (g) => {
      k.brillo(g, 790, 850, 300 + 500 * u, "255,214,130", 0.5 + 0.3 * u);
      k.rayosLuz(g, t, 790, 850, 0, 900, 1500, 0.45 * u);
      fig(g, t, EL, 540, mz(2150, 1900, sube), 1.1, { cara: k.expresion("cansada", "feliz", u), pose: k.poseFrente("mano extendida", "manos al cielo", u), luz: 0.6 * u, semilla: 2 });
    },
    bloom: 0.6,
  });
  k.palabraAnimada(g, "AMÉN", 540, 800, t, Tam - 0.05, { tam: 200 });
}
