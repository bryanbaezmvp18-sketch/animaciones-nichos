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
// «Y hoy te quiere decir algo: no te he olvidado.» Destello al cielo dorado entre nubes: la cámara sube hacia la gran luz
// que se abre; dos manos de luz bajan; en «olvidado» sostienen entre ellas un corazón de luz que late, el de él.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "destello";
const T0 = f(5).inicio, Tol = f(5).t("olvidado"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { y: 300, z: 1.05 }, { y: -100, z: 1.3 });
  const m = su(tr(t, T0 + 0.3, Tol - 0.2)), u = su(tr(t, Tol - 0.4, Tol + 0.3));
  e.escena(g, t, c, {
    fondo: "dg-cielo-oro", fo: { desenfoque: 0, oscuro: 0.3, tinte: "200,90,60", tinteAl: 0.2 },
    medio: (g) => {
      k.brillo(g, 540, 700, 500, "255,240,200", 0.3);
      sm.manoLuz(g, mz(150, 360, m), 1350, 1.8, 0.5, m);
      sm.manoLuz(g, mz(930, 720, m), 1350, 1.8, -0.5, m);
      if (u > 0) { k.brillo(g, 540, 1200, 400 * u, "255,180,170", 0.5 * u); sp.corazonLuz(g, 540, 1200, 40 + 90 * u + 8 * Math.sin(t * 6), { al: u }); }
    },
    bloom: 0.7,
  });
}
