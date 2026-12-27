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
// «Que el 2027 te encuentre libre, sanado y con el corazón lleno de esperanza.» Barrido a la torre del reloj: la aguja
// llega a las 12, estallan fuegos artificiales y aparece «2027» en letras de luz; en «corazón» un corazón de luz late
// sobre la ciudad; la cámara sube al cielo.
export const desde = (vv) => vv.frase(19).inicio;
export const entrada = "barrido";
const T0 = f(19).inicio, T27 = f(19).t("2027"), Tco = f(19).t("corazon"), Tfin = f(20).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { y: 60, x: 120, z: 1.3 }, { y: -200, z: 1.05 });
  e.escena(g, t, c, {
    fondo: "fa-reloj", fo: { desenfoque: 0 },
    medio: (g) => {
      fuegos(g, t, muchos(T27, 10, 0.45));
      k.brillo(g, 860, 520, 220, "255,236,180", 0.4 + 0.5 * su(tr(t, T27 - 0.2, T27 + 0.3)));
      const u = su(tr(t, Tco - 0.3, Tco + 0.3)); if (u > 0) sp.corazonLuz(g, 540, 1320, 40 + 70 * u + 6 * Math.sin(t * 6), { al: u });
    },
    frente: (g) => e.nieveCerca(g, t, 0.5, 10),
    bloom: 0.65,
  });
  k.palabraAnimada(g, "2027", 540, 800, t, T27 - 0.05, { tam: 230 });
}
