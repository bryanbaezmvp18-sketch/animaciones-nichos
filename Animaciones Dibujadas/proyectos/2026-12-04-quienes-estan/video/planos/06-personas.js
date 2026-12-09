import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
const burbuja = (g, x, y, r, al, fn) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); fn(); g.restore(); };
// «por las personas que todavía permanecen en mi vida.» Barrido: llegan flotando, una a una, fotos de sus momentos con
// las personas que quiere, brillando.
export const desde = (vv) => vv.frase(3).t("por");
export const entrada = "barrido";
const T0 = f(3).t("por"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.45, z0: 1.1, z1: 1.16 });
  p.luces(g, t, 600, 1);
  const pos = [[290, 900, -0.12], [790, 1000, 0.1], [540, 1420, 0.03]];
  pos.forEach(([x, y, r], i) => { const c = k.entra(tr(t, T0 + 0.1 + i * 0.4, T0 + 0.6 + i * 0.4)); if (c > 0) { k.brillo(g, x, y, 260, "255,214,150", 0.4 * c); p.polaroid(g, t, x, y + Math.sin(t * 2 + i) * 10, 1.25 * c, i, r, c); } });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.6 });
}
