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
// (Música, sin voz.) Barrido arriba al pesebre bajo la estrella: la cámara avanza despacio hacia el pesebre que brilla y
// sobre él se escribe, línea a línea, en letras de luz: «Hoy les ha nacido un Salvador, que es Cristo el Señor»,
// Lucas 2:11.
export const desde = (vv) => vv.frase(13).t("amen") + 2.6;
export const entrada = "barrido-v";
const T0 = f(13).t("amen") + 2.6, Tfin = T0 + 6.6;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tfin, { y: -260, x: 80, z: 1.0 }, { y: 160, x: -40, z: 1.5 }, { curva: (x) => x });
  e.escena(g, t, c, {
    fondo: "nb-pesebre", fo: { desenfoque: 1.5, oscuro: 0.15 },
    medio: (g) => {
      k.brillo(g, 540, 1420, 280 + 30 * Math.sin(t * 3), "255,232,170", 0.8);
      for (let i = 0; i < 12; i++) { const a = t * 0.7 + i * 0.52, r = 160 + 60 * Math.sin(t + i); k.brillo(g, 540 + Math.cos(a) * r, 1380 + Math.sin(a) * r * 0.5 - ((t * 50 + i * 37) % 220), 16, "255,236,170", 0.8); }
      const u = su(tr(t, T0 + 3.6, T0 + 5.6)); if (u > 0) { k.brillo(g, 540, mz(1420, 1250, u), 300 * u, "255,220,170", 0.5 * u); sp.corazonLuz(g, 540, mz(1420, 1250, u), 20 + 150 * u + 10 * Math.sin(t * 5), { al: u }); }
      for (let i = 0; i < 40; i++) { const y = ((t * (180 + (i % 5) * 40) + i * 97) % 2100) - 100, x = (i * 263) % 1080 + Math.sin(t * 2 + i) * 40; k.brillo(g, x, y, 10 + (i % 3) * 6, "255,226,150", 0.85); }
      { const q = tr(t, T0 + 2.8, T0 + 4.2); if (q > 0 && q < 1) { const x = mz(-100, 1180, q), y = mz(300, 900, q); k.brillo(g, x, y, 70, "255,245,210", 1); for (let j = 1; j < 12; j++) k.brillo(g, x - j * 34, y - j * 16, 50 - j * 3.5, "255,226,150", 0.6 * (1 - j / 12)); } }
      k.rayosLuz(g, t, 540, 0, 0, 300, 1500, 0.3 + 0.2 * Math.sin(t * 2));
    },
    bloom: 0.6,
  });
  e.versiculo(g, ["«Hoy les ha nacido", "un Salvador,", "que es Cristo", "el Señor»"], 540, 640, 96, tr(t, T0 + 0.3, T0 + 3.2));
  e.versiculo(g, ["Lucas 2:11"], 540, 1130, 70, tr(t, T0 + 3.4, T0 + 4.2), { color: "#ffd27a" });
}
