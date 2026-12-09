import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
const burbuja = (g, x, y, r, al, fn) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); fn(); g.restore(); };
// «y comenzaras a valorar a las personas que todavía puedes abrazar?» Barrido: él se da vuelta y ahí está su familia; su
// hija corre a sus brazos en «abrazar».
export const desde = (vv) => vv.frase(1).t("comenzaras") - 0.3;
export const entrada = "barrido";
const T0 = (f(1).t("comenzaras") - 0.3), Tab = f(1).t("abrazar"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  p.luces(g, t, 600, 1);
  p.arbol(g, t, 540, 1520, 0.7, 1);
  const u = su(tr(t, T0 + 0.5, Tab + 0.2));
  Q(g, t, p.ESPOSA, 760, 1840, 0.95, { cara: "feliz", pose: "manos al pecho", giro: -0.4, semilla: 17 });
  Q(g, t, p.MAMI, 940, 1840, 0.9, { cara: "feliz", pose: "manos al pecho", giro: -0.4, semilla: 5 });
  p.el(g, t, 300, 1850, 1.05, { cara: k.expresion("sorpresa", "ríe", u), pose: k.poseFrente("abajo", "brazos abiertos", u), giro: 0.4, semilla: 2 });
  Q(g, t, p.HIJA, mz(700, 420, u), 1870, 0.85, { cara: "ríe", pose: "brazos abiertos", giro: -0.4, corre: u < 0.95, paso: (t - T0) * 9, semilla: 19 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
