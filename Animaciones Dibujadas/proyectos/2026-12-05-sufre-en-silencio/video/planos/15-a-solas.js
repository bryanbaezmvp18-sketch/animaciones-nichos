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
// «recuérdale que no tiene que cargar con todo a solas.» Barrido al camino: carga sus piedras; una mano de luz las
// levanta y su familia llega a su lado.
export const desde = (vv) => vv.frase(6).t("recuerdale");
export const entrada = "barrido";
const T0 = f(6).t("recuerdale"), Tca = f(6).t("cargar"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.fondo(g, "camino-niebla", t, T0, Tfin, { z0: 1.08, z1: 1.12 });
  const u = su(tr(t, Tca - 0.3, Tca + 0.6)), w2 = su(tr(t, Tca + 0.4, Tfin - 0.2));
  const X = 540, S = 1880, E = 1.05, cy = p.caraY(p.ELLA, S, E);
  k.brillo(g, X, 500, 600, "255,226,170", 0.5 * u);
  Q(g, t, p.EL, mz(-150, 230, w2), 1880, 1.05, { cara: "sonrie", pose: "mano extendida", giro: 0.5, semilla: 2 });
  Q(g, t, p.HIJA, mz(1230, 850, w2), 1890, 0.8, { cara: "sonrie", pose: "brazos abiertos", giro: -0.5, semilla: 19 });
  ella(g, t, X, S, E, { cara: k.expresion("cansada", "feliz", u), pose: k.poseFrente("orando alto", "manos al pecho", u) });
  piedras(g, X, mz(cy - 170, cy - 700, u), 1.1, 1 - u * 0.6);
  m.manoLuz(g, X, mz(cy - 330, cy - 860, u), 1.2, 0, u);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4, velo: 0.9 });
}
