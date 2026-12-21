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
// «Antes de seguir luchando en silencio,» Barrido al camino del desierto: él empuja cuesta arriba una roca enorme,
// solo, sudando y apretando los dientes.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "barrido";
const T0 = f(2).inicio, Tfin = f(2).t("escucha");
export function dibuja(g, t) {
  p.fondo(g, "desierto-camino", t, T0, Tfin, { z0: 1.06, z1: 1.14 });
  const emp = Math.sin(t * 6) * 8;
  roca(g, 720 + emp, 1560, 300, t);
  el(g, t, 330 + emp * 0.6, 1880, 1.15, { cara: "cansada", pose: "mano extendida", giro: 0.7, paso: (t - T0) * 1.6 });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}

// una roca enorme, con luz y sombra
function roca(g, x, y, r, t) {
  g.save(); g.translate(x, y); g.rotate(Math.sin(t * 6) * 0.02);
  g.fillStyle = "rgba(0,0,0,0.25)"; g.beginPath(); g.ellipse(0, r * 0.95, r * 1.05, r * 0.18, 0, 0, 7); g.fill();
  const pts = [[-1, 0.1], [-0.85, -0.6], [-0.3, -0.98], [0.45, -0.9], [0.95, -0.35], [1, 0.4], [0.6, 0.95], [-0.5, 0.95]];
  g.beginPath(); pts.forEach(([a, b], i) => i ? g.lineTo(a * r, b * r) : g.moveTo(a * r, b * r)); g.closePath();
  const rg = g.createRadialGradient(-r * 0.35, -r * 0.45, r * 0.1, 0, 0, r * 1.2); rg.addColorStop(0, "#c9a47e"); rg.addColorStop(0.55, "#8a6648"); rg.addColorStop(1, "#4a3424");
  g.fillStyle = rg; g.fill(); g.strokeStyle = "#3a281c"; g.lineWidth = 8; g.stroke();
  g.strokeStyle = "rgba(60,40,28,0.6)"; g.lineWidth = 6; g.beginPath(); g.moveTo(-r * 0.4, -r * 0.5); g.lineTo(-r * 0.1, -r * 0.1); g.lineTo(r * 0.3, 0); g.moveTo(r * 0.2, r * 0.4); g.lineTo(r * 0.55, r * 0.6); g.stroke();
  g.restore();
}
