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
// «significa que toda su vida será igual.» Destello: la nubecita se va volando; sale el sol y su familia la toma de la mano.
export const desde = (vv) => vv.frase(10).t("significa");
export const entrada = "destello";
const T0 = f(10).t("significa"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, f(10).inicio, Tfin, { z0: 1.05, z1: 1.1 });
  const u = su(tr(t, T0, T0 + 1.0)), w2 = su(tr(t, T0 + 0.6, Tfin - 0.2));
  k.brillo(g, 540, 900, 900, "255,226,170", 0.55 * u);
  const X = 560, S = 1880, E = 1.05;
  Q(g, t, p.EL, mz(-150, 250, w2), 1880, 1.05, { cara: "feliz", pose: "mano extendida", giro: 0.5, semilla: 2 });
  Q(g, t, p.HIJA, mz(1230, 840, w2), 1890, 0.8, { cara: "ríe", pose: "mano extendida", giro: -0.5, semilla: 19 });
  ella(g, t, X, S, E, { cara: k.expresion("triste", "feliz", u), pose: k.poseFrente("se abraza", "brazos abiertos", u), luz: u * 0.4 });
  nube(g, t, mz(X, 1400, u), p.caraY(p.ELLA, S, E) - 330 - 200 * u, 1.2, 1 - u, 1 - u);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
