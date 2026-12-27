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
// (Música, sin voz.) Zoom a la casa familiar de noche: estallan fuegos artificiales de colores uno tras otro sobre la
// casa iluminada; se escribe «Escribe AMÉN» y debajo «y compártelo con tu familia»; la cámara se aleja hacia el cielo.
export const desde = (vv) => vv.frase(13).t("amen") + 15.2;
export const entrada = "zoom";
const T0 = f(13).t("amen") + 15.2, Tfin = v.duracion;
const fuegos = (g, t, lista) => { for (const [x, y, t0, col] of lista) { const u = (t - t0) / 1.4; if (u < 0 || u > 1) continue; const r = 40 + 230 * k.sale(Math.min(1, u * 1.6)); g.save(); g.globalCompositeOperation = "lighter"; for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2; const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r + 60 * u * u; g.globalAlpha = (1 - u) * 0.9; g.fillStyle = col; g.beginPath(); g.arc(px, py, 7 * (1 - u * 0.6), 0, 7); g.fill(); } g.restore(); k.brillo(g, x, y, 260, "255,220,160", 0.35 * (1 - u)); } };
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { y: 80, z: 1.3 }, { y: -220, z: 1.0 }, { curva: (x) => x });
  const L = []; for (let i = 0; i < 14; i++) L.push([200 + ((i * 337) % 700), 260 + ((i * 211) % 380), T0 + i * 0.45, ["#ffd27a", "#ff7a9a", "#9ad8ff", "#c8ff9a"][i % 4]]);
  e.escena(g, t, c, {
    fondo: "nb-casa-noche", fo: { desenfoque: 0 },
    medio: (g) => { fuegos(g, t, L); k.brillo(g, 520, 1100, 420, "255,214,130", 0.5); },
    frente: (g) => e.lucesCerca(g, t, 1990, 0.8, { comba: -80 }),
    bloom: 0.65,
  });
  e.versiculo(g, ["Escribe «AMÉN»"], 540, 760, 120, tr(t, T0 + 0.3, T0 + 1.2), { color: "#ffe6a0" });
  e.versiculo(g, ["y compártelo", "con tu familia"], 540, 1560, 80, tr(t, T0 + 1.6, T0 + 2.6));
}
