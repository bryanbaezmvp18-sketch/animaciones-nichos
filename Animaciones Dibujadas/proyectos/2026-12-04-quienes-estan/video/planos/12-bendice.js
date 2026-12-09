import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
const burbuja = (g, x, y, r, al, fn) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); fn(); g.restore(); };
// «Dios mío, bendice a quienes me han» Destello a la iglesia al amanecer: su familia y su amigo, de pie; rayos de luz
// bajan sobre ellos.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "destello";
const T0 = f(6).inicio, Tbe = f(6).t("bendice"), Tfin = f(6).t("dado");
export function dibuja(g, t) {
  p.fondo(g, "iglesia-amanecer", t, T0, Tfin, { z0: 1.12, z1: 1.05 });
  const u = su(tr(t, Tbe - 0.3, Tbe + 0.6));
  k.rayosLuz(g, t, 540, -200, 0, 800, 1900, 0.7 * u);
  [[p.PAPA, 130], [p.MAMI, 320], [p.AMIGO, 540], [p.ESPOSA, 750], [p.HIJA, 940]].forEach(([P, x], i) => Q(g, t, P, x, 1870, P === p.HIJA ? 0.7 : 0.82, { cara: k.expresion("paz", "ora arriba", u), pose: "orando", luz: u, giro: (540 - x) / 1100, semilla: 40 + i }));
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
