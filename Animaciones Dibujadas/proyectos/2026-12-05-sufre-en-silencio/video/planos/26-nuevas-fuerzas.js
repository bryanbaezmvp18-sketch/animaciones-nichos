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
// «despertar mañana con nuevas fuerzas.» Destello a la montaña al amanecer: sale el sol y ella abre los brazos, feliz.
export const desde = (vv) => vv.frase(12).t("despertar");
export const entrada = "destello";
const T0 = f(12).t("despertar"), Tfin = f(13).inicio;
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.12, z1: 1.04 });
  const u = su(tr(t, T0, T0 + 1.2));
  k.brillo(g, 540, 1000, 1000, "255,220,150", 0.7 * u);
  k.rayosLuz(g, t, 540, 900, 0, 900, 1400, 0.4 * u);
  ella(g, t, 540, 1900, 1.15, { cara: k.expresion("paz", "feliz", u), pose: k.poseFrente("abajo", "brazos abiertos", u), luz: u * 0.5 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
