import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Perdona mis quejas y» Barrido: con la cabeza baja y la mano en el pecho; sus quejas flotan a su alrededor y se
// desvanecen.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "barrido";
const T0 = f(6).inicio, Tfin = f(6).t("ayudame");
const QUEJAS = [["¿Por qué a mí?", 300, 820], ["No es justo", 780, 960], ["Ya no puedo", 280, 1150], ["Todo me sale mal", 760, 1300]];
export function dibuja(g, t) {
  p.fondo(g, "capilla-vitral", t, T0, Tfin, { oscuro: 0.35, z0: 1.1, z1: 1.16 });
  p.elCara(g, t, 540, 1180, 1.7, { cara: "triste", pose: "mano al pecho", inclina: 0.05, semilla: 2 });
  QUEJAS.forEach(([q, x, y], i) => {
    const a = su(tr(t, T0 + i * 0.12, T0 + i * 0.12 + 0.3)) * (1 - su(tr(t, Tfin - 0.5, Tfin - 0.1)));
    if (a <= 0.003) return;
    g.save(); g.globalAlpha = a; g.font = "800 50px Figtree"; g.textAlign = "center"; g.fillStyle = "rgba(20,16,24,0.6)"; k.redondo(g, x - 200, y - 50, 400, 74, 37); g.fill(); g.fillStyle = "#e8e0d8"; g.fillText(q, x, y); g.restore();
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
