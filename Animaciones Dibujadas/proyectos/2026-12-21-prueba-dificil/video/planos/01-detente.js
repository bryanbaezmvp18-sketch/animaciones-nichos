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
// «¡Detente un segundo!» Desde el fotograma 0, en la calle de día, él corre apurado hacia nosotros con su maletín; la
// cámara retrocede con él. En «Detente» todo frena de golpe: se para en seco, golpe de zoom, destello y «¡DETENTE!».
export const desde = () => 0;
export const entrada = "corte";
const Tde = f(1).inicio + 0.05, Tfin = f(2).inicio;
export function dibuja(g, t) {
  const para = su(tr(t, Tde, Tde + 0.25)), z = mz(1.25, 1.12, su(tr(t, 0, Tde + 0.2))) * k.golpeZoom(t, Tde, 0.08);
  p.zoomEn(g, 540, 1300, z, () => {
    p.fondo(g, "calle-dia", t, 0, Tfin, { z0: 1.1, z1: 1.04 });
    el(g, t, 540, 1880, mz(1.0, 1.15, su(tr(t, 0, Tde + 0.2))), { cara: k.expresion("preocupada", "sorpresa", para), pose: k.poseFrente("sostiene", "abajo", para), paso: para < 1 ? t * 9 : 0, corre: para < 0.5 });
  });
  k.brillo(g, 540, 900, 900, "255,226,170", 0.5 * para * (1 - tr(t, Tde + 0.3, Tfin)));
  k.palabraAnimada(g, "¡DETENTE!", 540, 760, t, Tde, { tam: 165, sale: Tfin });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
