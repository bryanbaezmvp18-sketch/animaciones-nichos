import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
const burbuja = (g, x, y, r, al, fn) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); fn(); g.restore(); };
// «A veces son esas personas que» Barrido: su familia y su amigo, uno al lado del otro, cada uno con un brillo cálido.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "barrido";
const T0 = f(11).inicio, Tfin = f(11).t("dios");
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  p.luces(g, t, 600, 1);
  [[p.PAPA, 130], [p.MAMI, 320], [p.AMIGO, 540], [p.ESPOSA, 750], [p.HIJA, 940]].forEach(([P, x], i) => { const a = su(tr(t, T0 + i * 0.2, T0 + i * 0.2 + 0.3)); k.brillo(g, x, 1500, 200, "255,214,150", 0.5 * a); Q(g, t, P, x, 1870, P === p.HIJA ? 0.7 : 0.82, { cara: "sonrie", pose: "saluda", luz: a, giro: (540 - x) / 1100, semilla: 40 + i }); });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
