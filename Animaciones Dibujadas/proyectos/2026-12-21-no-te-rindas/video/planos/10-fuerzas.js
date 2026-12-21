import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as al from "../alegria.js";
import * as vo from "../volver.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
const piedras = (g, x, y, s, a = 1) => { if (a <= 0.003) return; g.save(); g.globalAlpha *= a; p.piedra(g, x - 70 * s, y, 70 * s, 0.2); p.piedra(g, x + 70 * s, y + 10 * s, 64 * s, -0.3); p.piedra(g, x, y - 90 * s, 72 * s, 0.5); g.restore(); };
// «Dale fuerzas cuando quiera rendirse,» Destello a la montaña al amanecer: la figura de luz de Jesús detrás de ella;
// su batería se llena de verde y ella se endereza y abre los brazos con fuerza.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "destello";
const T0 = f(6).inicio, Tfin = f(6).t("paz");
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.1, z1: 1.04 });
  const u = su(tr(t, T0, Tfin - 0.3));
  k.rayosLuz(g, t, 540, -200, 0, 800, 1900, 0.5 * u);
  p.luzJesus(g, t, 560, 1860, 1.2, su(tr(t, T0, T0 + 0.6)));
  ella(g, t, 520, 1880, 1.1, { cara: k.expresion("cansada", "feliz", u), pose: k.poseFrente("abajo", "brazos abiertos", u), luz: 0.6 * u });
  p.bateria(g, 820, 880, 1.0, mz(0.05, 1, u), 1 - su(tr(t, Tfin - 0.5, Tfin - 0.2)));
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
