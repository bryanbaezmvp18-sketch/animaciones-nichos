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
// «Donde haya puertas cerradas, abre caminos» Barrido a una pared con una puerta enorme cerrada; él golpea y no se abre;
// en «abre» la puerta se abre y sale una luz cálida que lo baña.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "barrido";
const T0 = f(6).inicio, Tab = f(6).t("abre"), Tfin = f(6).t("caminos");
export function dibuja(g, t) {
  const fondo = g.createLinearGradient(0, 0, 0, 1920); fondo.addColorStop(0, "#5a3f3a"); fondo.addColorStop(1, "#2a1d1c");
  const z = mz(1.0, 1.1, su(tr(t, T0, Tfin)));
  p.zoomEn(g, 540, 1200, z, () => {
    g.fillStyle = fondo; g.fillRect(-200, -200, 1480, 2320);
    g.fillStyle = "rgba(255,255,255,0.05)"; for (let y = 0; y < 1920; y += 90) for (let x = (y / 90) % 2 ? 0 : 90; x < 1080; x += 180) g.fillRect(x, y, 170, 80);
    g.fillStyle = "#3a2a24"; g.fillRect(-200, 1650, 1480, 400);
    const a = su(tr(t, Tab - 0.05, Tab + 0.5));
    pu.puerta(g, 540, 1650, 480, 940, { abre: a, luz: a, t });
    k.brillo(g, 540, 1250, 900, "255,214,150", 0.7 * a);
    el(g, t, 760, 1880, 1.1, { cara: k.expresion("triste", "sorpresa", a), pose: k.poseFrente("mano extendida", "brazos abiertos", a), giro: -0.4, luz: a });
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.3 });
}
