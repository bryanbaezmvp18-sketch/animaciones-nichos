import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
const nube = (g, t, x, y, s, al, llueve = 1) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.strokeStyle = "rgba(150,190,230,0.8)"; g.lineWidth = 4; for (let i = 0; i < 14; i++) { const xx = x + (((i * 53) % 260) - 130) * s, yy = y + 40 * s + ((t * 700 + i * 97) % (360 * s)); if (llueve > 0) { g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx - 6, yy + 26); g.stroke(); } } g.fillStyle = "#9aa4b4"; [[-90, 10, 70], [-20, -20, 90], [70, 5, 75], [0, 25, 80]].forEach(([dx, dy, r]) => { g.beginPath(); g.arc(x + dx * s, y + dy * s, r * s, 0, 7); g.fill(); }); g.restore(); };
const piedras = (g, x, y, s, al = 1) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; p.piedra(g, x - 70 * s, y, 70 * s, 0.2); p.piedra(g, x + 70 * s, y + 10 * s, 64 * s, -0.3); p.piedra(g, x, y - 90 * s, 72 * s, 0.5); g.restore(); };
// «por esa persona que está sufriendo en silencio.» Barrido a la parada del autobús de día: ella, sentada y triste;
// la gente pasa mirando el celular sin notarla.
export const desde = (vv) => vv.frase(2).t("por");
export const entrada = "barrido";
const T0 = f(2).t("por"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.1 });
  const u = (t - T0) / (Tfin - T0);
  k.figura(g, mz(1150, 700, u), 1840, { tipo: "hombre", cara: "neutra", pose: "sostiene", giro: -0.8, paso: (t - T0) * 5, t, esc: 0.95, semilla: 33 });
  k.figura(g, mz(-100, 250, u), 1850, { tipo: "joven-chica", cara: "neutra", pose: "sostiene", giro: 0.8, paso: (t - T0) * 5, t, esc: 0.9, semilla: 34 });
  ella(g, t, 520, 1800, 1.05, { postura: "sentada", silla: false, cara: "triste", pose: "se abraza" });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
