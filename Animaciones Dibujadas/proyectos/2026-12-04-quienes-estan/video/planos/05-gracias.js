import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
const burbuja = (g, x, y, r, al, fn) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); fn(); g.restore(); };
// «Señor, hoy quiero darte las gracias» Destello a la noche de Navidad: de rodillas bajo el cielo estrellado, da gracias
// con la mano en el pecho; brilla la estrella.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "destello";
const T0 = f(3).inicio, Tfin = f(3).t("por");
export function dibuja(g, t) {
  p.fondo(g, "cielo-estrellado", t, T0, Tfin, { z0: 1.1, z1: 1.04 });
  const u = su(tr(t, T0, T0 + 1));
  p.estrellaBelen(g, t, 760, 700, 1.2, u);
  p.el(g, t, 480, 1880, 1.15, { postura: "arrodillada", cara: k.expresion("ora", "ora arriba", u), pose: "mano al pecho", luz: u * 0.7, semilla: 2 });
  p.nieve(g, t, 0.8);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
