import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
// «las palabras que nos lastimaron y» Barrido: su papá y él, frente a frente; entre ellos vuelan palabras que hieren.
export const desde = (vv) => vv.frase(4).t("palabras") - 0.1;
export const entrada = "barrido";
const T0 = f(4).t("palabras") - 0.1, Tfin = f(4).t("esos");
const PAL = [["¡Nunca cambias!", 540, 760], ["Me decepcionaste", 540, 930], ["No te necesito", 540, 1100]];
export function dibuja(g, t) {
  p.fondo(g, "comedor-noche", t, T0, Tfin, { oscuro: 0.45, z0: 1.05, z1: 1.12 });
  p.el(g, t, 250, 1860, 1.05, { cara: "enojada", habla: 1, pose: "señala", giro: 0.5, semilla: 2 });
  Q(g, t, p.PAPA, 830, 1860, 1.0, { cara: "triste", habla: 0.6, pose: "en la cintura", giro: -0.5, semilla: 4 });
  PAL.forEach(([q, x, y], i) => {
    const a = su(tr(t, T0 + 0.15 + i * 0.35, T0 + 0.4 + i * 0.35));
    if (a <= 0.003) return;
    const dx = (i % 2 ? 1 : -1) * 60 * Math.sin(t * 3);
    g.save(); g.globalAlpha = a; g.font = "800 52px Figtree"; g.textAlign = "center"; g.fillStyle = "rgba(60,10,10,0.7)"; k.redondo(g, x - 230 + dx, y - 54, 460, 78, 39); g.fill(); g.fillStyle = "#ff8a7a"; g.fillText(q, x + dx, y); g.restore();
  });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
