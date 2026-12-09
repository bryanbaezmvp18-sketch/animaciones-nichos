import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
const burbuja = (g, x, y, r, al, fn) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); fn(); g.restore(); };
// «y una palabra de aliento cuando más la necesitaba.» Barrido: su amigo le pone la mano en el hombro y le habla; a su
// alrededor se encienden palabras de luz: «Tú puedes», «Aquí estoy».
export const desde = (vv) => vv.frase(6).t("y");
export const entrada = "barrido";
const T0 = f(6).t("y"), Tal = f(6).t("aliento"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.08, z1: 1.14 });
  const u = su(tr(t, Tal - 0.3, Tfin - 0.5));
  p.el(g, t, 380, 1860, 1.1, { cara: k.expresion("triste", "sonrie", u), pose: "abajo", giro: 0.4, semilla: 2 });
  Q(g, t, p.AMIGO, 740, 1860, 1.05, { cara: "sonrie", habla: 1, pose: "mano extendida", giro: -0.5, semilla: 25 });
  p.motivo(g, "Tú puedes", 300, 840, su(tr(t, Tal - 0.1, Tal + 0.3)), 56);
  p.motivo(g, "Aquí estoy", 780, 980, su(tr(t, Tal + 0.4, Tal + 0.8)), 56);
  p.motivo(g, "No estás solo", 520, 1180, su(tr(t, Tal + 0.9, Tal + 1.3)), 56);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
