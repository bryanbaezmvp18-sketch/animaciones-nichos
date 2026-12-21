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
// «respuesta. Amén.» Zoom a la capilla de los vitrales: él, su esposa y su hija oran juntos, de rodillas, bañados de luz
// de colores; «AMÉN» en letras de luz.
export const desde = (vv) => vv.frase(9).t("respuesta");
export const entrada = "zoom";
const T0 = f(9).t("respuesta"), Tam = f(10).inicio, Tfin = v.duracion;
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1300, mz(1.12, 1.0, su(tr(t, T0, Tfin))), () => {
    p.fondo(g, "capilla-vitral", t, T0, Tfin, {});
    k.rayosLuz(g, t, 540, -200, 0, 800, 1900, 0.5);
    el(g, t, 300, 1880, 1.0, { postura: "arrodillada", cara: "ora", pose: "orando", luz: 0.6, giro: 0.2 });
    Q(g, t, ESPOSA, 780, 1880, 1.0, { postura: "arrodillada", cara: "ora", pose: "orando", luz: 0.6, giro: -0.2, semilla: 23 });
    Q(g, t, { tipo: "nina" }, 540, 1890, 0.75, { postura: "arrodillada", cara: "ora", pose: "orando", luz: 0.6, semilla: 19 });
  });
  k.palabraAnimada(g, "AMÉN", 540, 800, t, Tam - 0.05, { tam: 190 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
