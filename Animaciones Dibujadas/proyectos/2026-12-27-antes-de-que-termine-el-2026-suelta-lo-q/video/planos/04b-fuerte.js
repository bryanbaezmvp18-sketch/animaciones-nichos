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
// «Te mostrabas fuerte para los demás, pero nadie sabía cuánto te dolía.» Barrido al camino al atardecer: ella camina hacia
// la cámara sacando pecho con una sonrisa grande de máscara mientras a su lado pasan siluetas de gente que la saludan; en
// «nadie» la máscara se le cae al suelo y se ve que llora; la cámara se acerca deprisa a su cara.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido";
const T0 = f(5).inicio, Tna = f(5).t("nadie"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: 160, y: 80, z: 1.0 }, { x: 0, y: -120, z: 1.45 }, { curva: (x) => x });
  const u = su(tr(t, Tna - 0.2, Tna + 0.5));
  e.escena(g, t, c, {
    fondo: "fa-camino", fo: { desenfoque: 0.6 },
    medio: (g) => {
      for (let i = 0; i < 4; i++) { const x = ((t - T0) * 260 + i * 330) % 1500 - 200; g.save(); g.globalAlpha = 0.9; fig(g, t, i % 2 ? PAPA : ABUELA, x, 1640 - (i % 2) * 20, 0.6, { cara: "sonrie", pose: "saluda", giro: 0.6, paso: t * 3 + i, semilla: 20 + i }); g.restore(); }
      const s = fig(g, t, ELLA, 540, 1900, 1.15, { cara: u > 0.5 ? "llora" : "sonrie", pose: k.poseFrente("en la cintura", "manos al pecho", u), paso: (t - T0) * 2 * (1 - u), semilla: 3 });
      co.mascara(g, s.cabeza[0] + 160 * u, mz(s.cabeza[1], 1860, u), 1.0, 1.2 * u, 1);
      if (u > 0.5) { vo.lagrima(g, s.ojos[0][0], s.ojos[0][1] + 20, s.ojos[0][0] - 8, s.ojos[0][1] + 220, tr(t, Tna + 0.3, Tna + 1.0)); vo.lagrima(g, s.ojos[1][0], s.ojos[1][1] + 20, s.ojos[1][0] + 8, s.ojos[1][1] + 220, tr(t, Tna + 0.6, Tna + 1.3)); }
    },
    bloom: 0.4,
  });
}
