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
// «regálale tranquilidad.» Destello a la playa: la sombra se deshace; ella respira tranquila con los ojos cerrados y pasa
// una paloma.
export const desde = (vv) => vv.frase(8).t("regalale");
export const entrada = "destello";
const T0 = f(8).t("regalale"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.fondo(g, "playa-atardecer", t, T0, Tfin, { z0: 1.1, z1: 1.04 });
  const u = su(tr(t, T0, Tfin));
  ella(g, t, 540, 1880, 1.1, { cara: "paz", pose: "manos al pecho", luz: 0.4 });
  p.paloma(g, t, mz(200, 860, u), mz(900, 700, u), 1.0, 1);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
