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
// «...planes de bien y no de mal». Jeremías 29:11.» Destello al cielo dorado: una paloma vuela por delante de la luz
// y la cámara sube con ella entre las nubes; en «Jeremías» se escribe «Jeremías 29:11» en letras de luz.
export const desde = (vv) => vv.frase(8).t("planes", 2);
export const entrada = "destello";
const T0 = f(8).t("planes", 2), Tje = f(9).inicio, Tfin = f(10).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { y: 360, z: 1.1 }, { y: -240, z: 1.35 }, { curva: (x) => x });
  const q = tr(t, T0, Tfin);
  e.escena(g, t, c, {
    fondo: "dg-cielo-oro", fo: { oscuro: 0.3, tinte: "200,90,60", tinteAl: 0.2 },
    medio: (g) => {
      k.rayosLuz(g, t, 540, 500, 0, 900, 1600, 0.4);
      sp.paloma(g, t, mz(-100, 1180, q), mz(1500, 700, q) + Math.sin(t * 4) * 30, 1.6);
      for (let i = 0; i < 20; i++) k.brillo(g, (i * 157 + t * 60) % 1080, 300 + (i * 241) % 1500, 12, "255,236,170", 0.8);
    },
    bloom: 0.6,
  });
  e.versiculo(g, ["Jeremías 29:11"], 540, 1000, 120, tr(t, Tje - 0.1, Tje + 0.5), { color: "#ffffff" });
}
