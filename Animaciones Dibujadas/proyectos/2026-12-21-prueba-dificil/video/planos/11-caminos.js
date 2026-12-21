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
// «caminos conforme a tu voluntad.» Zoom a través de la puerta: al otro lado, un camino de luz sube por la montaña al
// amanecer; él lo empieza a recorrer.
export const desde = (vv) => vv.frase(6).t("caminos");
export const entrada = "zoom";
const T0 = f(6).t("caminos"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.0, z1: 1.1, y0: 1000, y1: 940 });
  k.rayosLuz(g, t, 540, -200, 0, 800, 1900, 0.45);
  // el camino de luz
  g.save(); g.globalCompositeOperation = "lighter";
  const cg = g.createLinearGradient(0, 1920, 0, 1100); cg.addColorStop(0, "rgba(255,220,150,0.55)"); cg.addColorStop(1, "rgba(255,220,150,0)");
  g.fillStyle = cg; g.beginPath(); g.moveTo(280, 1920); g.quadraticCurveTo(560, 1500, 520, 1100); g.lineTo(560, 1100); g.quadraticCurveTo(640, 1500, 820, 1920); g.closePath(); g.fill();
  g.restore();
  el(g, t, 540, mz(1900, 1840, su(tr(t, T0, Tfin))), mz(1.1, 0.95, su(tr(t, T0, Tfin))), { cara: "esperanza", pose: "abajo", paso: (t - T0) * 4, giro: 0.1, luz: 0.5 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
