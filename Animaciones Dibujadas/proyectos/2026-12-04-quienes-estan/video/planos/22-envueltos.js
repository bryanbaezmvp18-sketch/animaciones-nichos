import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
const burbuja = (g, x, y, r, al, fn) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); fn(); g.restore(); };
// «no siempre vienen envueltos.» Barrido: un regalo enorme; en «envueltos» se abre y de dentro sale su hija riendo con
// los brazos abiertos.
export const desde = (vv) => vv.frase(10).t("no");
export const entrada = "barrido";
const T0 = f(10).t("no"), Ten = f(10).t("envueltos"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.25, z0: 1.1, z1: 1.14 });
  const u = su(tr(t, Ten - 0.2, Ten + 0.4));
  k.brillo(g, 540, 1500, 600, "255,214,150", 0.6 * u);
  Q(g, t, p.HIJA, 540, mz(1950, 1880, u), 1.15, { cara: "ríe", pose: "brazos abiertos", luz: u, semilla: 19 });
  g.save(); g.globalAlpha = 1 - u; p.regalo(g, 540, 1620, 4.2, Math.sin(t * 12) * 0.03); g.restore();
  p.confeti(g, t, 0, 900, 1080, 1000, u, Ten);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
