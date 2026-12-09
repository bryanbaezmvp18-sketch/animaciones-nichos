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
// «Dios mío, tú conoces esas lágrimas que nadie vio y» Destello a la montaña al amanecer: ella ora mirando al cielo y
// sus lágrimas suben como gotas de luz.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "destello";
const T0 = f(4).inicio, Tla = f(4).t("lagrimas"), Tfin = f(4).t("y");
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.1, z1: 1.04 });
  k.rayosLuz(g, t, 540, -200, 0, 800, 1900, 0.5);
  const X = 540, S = 2050, E = 1.3, cy = p.caraY(p.ELLA, S, E);
  ella(g, t, X, S, E, { cara: "llora", pose: "orando", luz: 0.4 });
  for (let i = 0; i < 6; i++) p.lagrima(g, X + (i % 2 ? 50 : -50), cy + 40, X + (i - 2.5) * 90, 300, tr(t, Tla - 0.4 + i * 0.25, Tla + 0.8 + i * 0.25));
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
