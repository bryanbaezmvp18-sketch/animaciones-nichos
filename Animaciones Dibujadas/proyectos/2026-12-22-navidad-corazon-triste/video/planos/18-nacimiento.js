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
// «La Navidad nos recuerda el nacimiento de Jesús, quien vino al mundo para traer luz y esperanza.» Destello al establo
// de Belén: María y José de rodillas junto al pesebre donde duerme el Niño; la cámara avanza entre la paja hasta el
// pesebre y en «luz» el Niño se enciende: rayos de oro que llenan el establo mientras la cámara retrocede.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "destello";
const T0 = f(9).inicio, Tlu = f(9).t("luz"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  const ida = e.cam(t, T0, Tlu - 0.3, { y: -160, x: 90, z: 1.0 }, { y: 120, x: -30, z: 1.5 }), u = su(tr(t, Tlu - 0.4, Tlu + 0.6));
  const c = { x: ida.x, y: mz(ida.y, 0, su(tr(t, Tlu - 0.3, Tfin))), z: mz(ida.z, 1.05, su(tr(t, Tlu - 0.3, Tfin))) };
  e.escena(g, t, c, {
    fondo: "nv-establo", fo: { desenfoque: 0.6 },
    medio: (g) => {
      k.luzCalida(g, 540, 1300, 500, 0.5 + 0.4 * u);
      for (let i = 0; i < 14; i++) { const a = t * 0.6 + i * 0.45, r = 140 + 90 * Math.sin(t * 1.3 + i); k.brillo(g, 540 + Math.cos(a) * r, 1180 + Math.sin(a) * r * 0.6 - ((t * 60 + i * 40) % 260), 18, "255,236,170", 0.8); }
      k.brillo(g, 540, 1300, 130 + 40 * Math.sin(t * 4), "255,240,190", 0.9);
      fig(g, t, n.MARIA, 250, 1880, 0.95, { postura: "arrodillada", cara: "paz", pose: "manos al pecho", giro: 0.5, luz: 0.7 });
      fig(g, t, n.JOSE, 840, 1880, 1.0, { postura: "arrodillada", cara: "sonrie", pose: "orando", giro: -0.5, luz: 0.6 });
      k.rayosLuz(g, t, 540, 1300, Math.PI, 1100, 1500, 0.6 * u);
      k.brillo(g, 540, 1300, 300 + 600 * u, "255,226,150", 0.7 * u);
    },
    frente: (g) => e.nieveCerca(g, t, 0.25, 6),
    bloom: 0.6,
  });
}
