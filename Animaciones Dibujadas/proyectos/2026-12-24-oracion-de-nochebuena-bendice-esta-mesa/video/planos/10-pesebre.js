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
// «Y que el Niño Jesús, que nació en un humilde pesebre, nazca también en nuestro corazón.» Destello al pesebre: la
// cámara avanza hacia el pesebre bajo la estrella, que brilla con la luz del Niño; en «nazca» sube del pesebre un gran
// corazón de luz que llena la pantalla.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "destello";
const T0 = f(10).inicio, Tna = f(10).t("nazca"), Tco = f(10).t("corazon"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  const c = e.cam(t, T0, Tna, { y: -120, z: 1.0 }, { y: 120, z: 1.35 });
  const u = su(tr(t, Tna - 0.2, Tco + 0.2));
  e.escena(g, t, c, {
    fondo: "nb-pesebre", fo: { desenfoque: 0 },
    medio: (g) => {
      k.brillo(g, 540, 1420, 260 + 30 * Math.sin(t * 3), "255,232,170", 0.8);
      for (let i = 0; i < 12; i++) { const a = t * 0.7 + i * 0.52, r = 160 + 60 * Math.sin(t + i); k.brillo(g, 540 + Math.cos(a) * r, 1380 + Math.sin(a) * r * 0.5 - ((t * 50 + i * 37) % 220), 16, "255,236,170", 0.8); }
      if (u > 0) { k.brillo(g, 540, mz(1420, 1050, u), 320 * u, "255,220,170", 0.4 * u); sp.corazonLuz(g, 540, mz(1420, 1050, u), 30 + 110 * u, { al: u }); }
    },
    bloom: 0.7,
  });
}
