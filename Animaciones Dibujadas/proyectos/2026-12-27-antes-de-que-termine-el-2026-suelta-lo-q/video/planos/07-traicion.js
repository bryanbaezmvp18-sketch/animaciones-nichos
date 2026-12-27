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
// «La traición que no esperaba, la mentira que me rompió el corazón y la soledad de tantas noches.» Barrido al cuarto de
// noche, ahora de cerca: ella mira el celular que brilla frío en sus manos; en «corazón» se le parte un corazón en el
// pecho; en «soledad» la cámara se aleja y la deja pequeña y sola junto a la ventana con lluvia.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "barrido";
const T0 = f(8).inicio, Tco = f(8).t("corazon"), Tso = f(8).t("soledad"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  const ida = e.cam(t, T0, Tso, { x: -80, y: -60, z: 1.25 }, { x: 60, y: -40, z: 1.5 }, { curva: (x) => x }), w = su(tr(t, Tso - 0.2, Tfin - 0.2));
  const c = { x: ida.x, y: mz(ida.y, 40, w), z: mz(ida.z, 1.0, w) };
  const u = su(tr(t, Tco - 0.3, Tco + 0.4));
  e.escena(g, t, c, {
    fondo: "fa-cuarto-celular", fo: { oscuro: 0.15 },
    medio: (g) => {
      const s = fig(g, t, ELLA, 540, 1900, 1.1, { postura: "sentada", silla: false, cara: k.expresion("preocupada", "llora", u), pose: "sostiene", semilla: 3 });
      const hx = (s.manoIzq[0] + s.manoDer[0]) / 2, hy = (s.manoIzq[1] + s.manoDer[1]) / 2;
      g.fillStyle = "#1a1f2e"; k.redondo(g, hx - 45, hy - 90, 90, 150, 14); g.fill(); g.fillStyle = "#8ec8ff"; k.redondo(g, hx - 38, hy - 82, 76, 132, 10); g.fill();
      k.brillo(g, hx, hy - 20, 240, "140,200,255", 0.6);
      for (let i = 0; i < 5; i++) { const q = ((t - T0) * 0.9 + i * 0.2) % 1; g.save(); g.globalAlpha = (1 - q) * 0.95; g.fillStyle = i % 2 ? "#ff5a6a" : "#ffffff"; k.redondo(g, hx - 120 + (i % 3) * 80, hy - 160 - q * 520, 150, 56, 26); g.fill(); g.restore(); }
      co.corazon(g, t, s.pecho[0], s.pecho[1] + 10, 90, { grietas: u, brillo: 0.3, al: u });
    },
    frente: (g) => sp.lluvia(g, t, 0.3),
    bloom: 0.45,
  });
}
