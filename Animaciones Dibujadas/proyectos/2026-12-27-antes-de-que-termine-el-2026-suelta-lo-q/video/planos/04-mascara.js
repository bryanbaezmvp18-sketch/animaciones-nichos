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
// «Y aunque sonreías, por dentro seguías llevando ese peso. Te mostrabas fuerte para los demás, pero nadie sabía cuánto te
// dolía.» Barrido a su cuarto de noche con el celular encendido en la cama: ella sostiene delante de su cara una máscara
// sonriente; en «peso» le aparece el saco a la espalda; en «nadie» baja la máscara y se ve que llora; la cámara la rodea.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "barrido";
const T0 = f(4).inicio, Tpe = f(4).t("peso"), Tna = 999, Tfin = f(5).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { x: -220, z: 1.0 }, { x: 200, y: 60, z: 1.32 }, { curva: (x) => x });
  const p = su(tr(t, Tpe - 0.5, Tpe + 0.3)), u = su(tr(t, Tna - 0.2, Tna + 0.5));
  e.escena(g, t, c, {
    fondo: "fa-cuarto-celular",
    medio: (g) => {
      const yc = 1900 - k.altoCabeza("mujer") * 1.1;
      if (p > 0) { g.save(); g.globalAlpha = p; co.saco(g, mz(380, 600, tr(t, T0, Tfin)) + 170, yc + 230, 1.4, 0.25); g.restore(); }
      const s = fig(g, t, ELLA, mz(380, 600, tr(t, T0, Tfin)), 1900, 1.1, { paso: (t - T0) * 2, giro: 0.3,  cara: u > 0.5 ? "llora" : "triste", pose: "sostiene", giro: 0.2, semilla: 3 });
      co.mascara(g, s.cabeza[0], mz(s.cabeza[1], s.cabeza[1] + 260, u), 1.0, 0.1 * u, 1);
      if (u > 0.5) vo.lagrima(g, s.ojos[0][0], s.ojos[0][1] + 20, s.ojos[0][0] - 8, s.ojos[0][1] + 220, tr(t, Tna + 0.3, Tna + 1.1));
      k.brillo(g, 430, 1320, 160 + 60 * Math.sin(t * 5), "160,200,255", 0.5);
    },
    frente: (g) => sp.lluvia(g, t, 0.25),
    bloom: 0.4,
  });
}
