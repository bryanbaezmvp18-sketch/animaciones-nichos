import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
const burbuja = (g, x, y, r, al, fn) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); fn(); g.restore(); };
// «por esos amigos sinceros y» Barrido al parque: él y su amigo, abrazados de lado, ríen.
export const desde = (vv) => vv.frase(4).t("por") + 1.28;
export const entrada = "barrido";
const T0 = f(4).t("por") + 1.28, Tfin = f(4).t("quienes") - 0.18;
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  k.abrazoLado(g, t, { ...p.EL }, { ...p.AMIGO }, 540, 1860, 1.1, { caraA: "ríe", caraB: "ríe", juntos: su(tr(t, T0, T0 + 0.5)) });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
