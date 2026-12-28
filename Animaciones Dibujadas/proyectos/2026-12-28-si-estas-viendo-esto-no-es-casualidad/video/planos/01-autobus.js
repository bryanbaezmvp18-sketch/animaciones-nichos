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
// «¡Espera! Si estás viendo esto, no es casualidad.» Desde el fotograma 0 la cámara vuela por el pasillo del autobús de
// noche, entre las luces de la ciudad, hasta el muchacho sentado que mira su celular; en «casualidad» la pantalla estalla
// en luz dorada y le ilumina la cara.
export const desde = () => 0;
export const entrada = "corte";
const Tca = f(2).t("casualidad"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, 0, Tfin, { y: -160, z: 0.95 }, { y: 120, x: 40, z: 1.45 }, { curva: k.entra });
  const u = su(tr(t, Tca - 0.3, Tca + 0.3));
  e.escena(g, t, c, {
    fondo: "dg-autobus", fo: { desenfoque: 0.6 },
    medio: (g) => {
      for (let i = 0; i < 6; i++) k.brillo(g, (i % 2 ? 90 : 990), ((t * 900 + i * 380) % 2200) - 200, 70, i % 3 ? "255,120,180" : "120,200,255", 0.5);
      const s = fig(g, t, EL, 540, 1900, 1.15, { postura: "sentada", silla: false, cara: k.expresion("cansada", "sorpresa", u), pose: "sostiene", semilla: 2 });
      const hx = (s.manoIzq[0] + s.manoDer[0]) / 2, hy = (s.manoIzq[1] + s.manoDer[1]) / 2;
      g.fillStyle = "#1a1f2e"; k.redondo(g, hx - 45, hy - 90, 90, 150, 14); g.fill(); g.fillStyle = u > 0.3 ? "#ffe6a0" : "#8ec8ff"; k.redondo(g, hx - 38, hy - 82, 76, 132, 10); g.fill();
      k.brillo(g, hx, hy - 40, 160 + 500 * u, "255,214,140", 0.4 + 0.5 * u);
      k.rayosLuz(g, t, hx, hy - 40, 0, 600 * u, 1200, 0.5 * u);
    },
    bloom: 0.55,
  });
}
