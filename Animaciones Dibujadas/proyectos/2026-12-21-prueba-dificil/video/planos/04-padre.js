import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
import * as de from "../deudas.js";
import * as eb from "../estoybien.js";
import * as vo from "../volver.js";
import * as ca from "../caracter.js";
import * as fa from "../familia.js";
import * as co from "../corazon.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// el protagonista de este video: chaqueta azul
const JOSE = { tipo: "hombre", ropa: { chaqueta: "#2f6bb0", chaqueta2: "#1d4578", claro: "#5f95d6" } };
const ESPOSA = { tipo: "mujer", pelo: "largo", ropa: { chaqueta: "#c2508a", chaqueta2: "#8a2f5e", claro: "#e07fb0", pelo: "#2a1a12" } };
const el = (g, t, x, suelo, esc, o = {}) => Q(g, t, JOSE, x, suelo, esc, { semilla: 7, ...o });
// «Padre celestial, hoy te pido» Zoom a la iglesia por dentro: una abuelita de rodillas ora con las manos juntas entre
// velas encendidas; la cámara se acerca despacio.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "zoom";
const T0 = f(3).inicio, Tfin = f(3).t("por");
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1400, mz(1.0, 1.12, su(tr(t, T0, Tfin))), () => {
    p.fondo(g, "iglesia-interior", t, T0, Tfin, { z0: 1.05, z1: 1.08 });
    k.rayosLuz(g, t, 760, -200, -0.2, 600, 1900, 0.4);
    Q(g, t, { tipo: "abuela" }, 540, 1880, 1.15, { postura: "arrodillada", cara: "ora arriba", pose: "orando", luz: 0.5, semilla: 5 });
    [[180, 1800, 1], [300, 1840, 0.8], [800, 1830, 0.9], [910, 1790, 0.7]].forEach(([x, y, s], i) => m.vela(g, t + i, x, y, s, 0.8 - i * 0.1, 1));
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
