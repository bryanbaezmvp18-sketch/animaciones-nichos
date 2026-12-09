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
// «calma sus pensamientos y» Barrido al campo: sus preocupaciones se alejan y se deshacen; ella cierra los ojos en paz.
export const desde = (vv) => vv.frase(5).t("calma");
export const entrada = "barrido";
const T0 = f(5).t("calma"), Tfin = f(5).t("dale");
export function dibuja(g, t) {
  p.fondo(g, "campo-flores", t, T0, Tfin, { z0: 1.1, z1: 1.16 });
  const u = su(tr(t, T0, Tfin - 0.1));
  ella(g, t, 540, 2500, 1.7, { cara: k.expresion("preocupada", "paz", u), pose: "abajo" });
  p.nubesPreocupacion(g, t, 540, 900, 1 - u, ["Cuentas", "Trabajo", "Hijos", "Salud"], u);
  p.mariposas(g, t, 540, 900, u, 4);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
