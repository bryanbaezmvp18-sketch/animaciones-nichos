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
// «Ayúdale a confiar, incluso cuando todavía no vea la respuesta.» Barrido al camino de niebla: él camina entre la
// niebla sin ver adelante; la figura de luz de Jesús lo lleva de la mano y la niebla se va abriendo.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "barrido";
const T0 = f(9).inicio, Tfin = f(9).t("respuesta");
export function dibuja(g, t) {
  const u = su(tr(t, T0, Tfin));
  p.fondo(g, "camino-niebla", t, T0, Tfin, { z0: 1.12, z1: 1.04 });
  p.luzJesus(g, t, 690, 1860, 1.1, su(tr(t, T0, T0 + 0.7)), { paso: (t - T0) * 3, pose: "de la mano der" });
  el(g, t, 420, 1870, 1.05, { cara: k.expresion("preocupada", "paz", u), pose: "de la mano izq", paso: (t - T0) * 3 + 1.5, luz: 0.4 });
  // la niebla delante, que se abre
  g.save(); const ng = g.createLinearGradient(0, 0, 0, 1920); ng.addColorStop(0, "rgba(235,235,240,0)"); ng.addColorStop(0.3, "rgba(235,235,240,0)"); ng.addColorStop(0.6, `rgba(225,228,235,${0.6 * (1 - u)})`); ng.addColorStop(1, `rgba(225,228,235,${0.25 * (1 - u)})`); g.fillStyle = ng; g.fillRect(0, 0, 1080, 1920); g.restore();
  velo(g); m.acabado(g, t, { bloom: 0.45, bokeh: 0.4, velo: 0.9 });
}

function velo(g) { const vg = g.createLinearGradient(0, 200, 0, 700); vg.addColorStop(0, "rgba(40,45,60,0.45)"); vg.addColorStop(1, "rgba(40,45,60,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 760); }
