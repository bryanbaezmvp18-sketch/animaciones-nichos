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
// «vuelva a encontrar motivos para sonreír.» Destello la sala: su hija llega corriendo y la abraza; vuelven los colores y
// ella ríe.
export const desde = (vv) => vv.frase(7).t("vuelva");
export const entrada = "destello";
const T0 = f(7).t("vuelva"), Tso = f(7).t("sonreir"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, f(7).inicio, Tfin, { z0: 1.05, z1: 1.1 });
  const u = su(tr(t, T0, Tso));
  ella(g, t, 540, 1830, 1.15, { postura: "sentada", silla: false, cara: k.expresion("triste", "ríe", u), pose: k.poseFrente("se abraza", "brazos abiertos", u) });
  Q(g, t, p.HIJA, mz(1150, 760, u), 1870, 0.85, { cara: "ríe", pose: "brazos abiertos", giro: -0.5, corre: u < 0.95, paso: (t - T0) * 9, semilla: 19 });
  p.gris(g, 0.75 * (1 - u));
  p.mariposas(g, t, 540, 1000, u, 6);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
