import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Te pido que intercedas ante tu Hijo Jesús» Barrido hacia arriba: la Virgen ora mirando al cielo; desde arriba baja una
// cruz de luz.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido-v";
const T0 = f(5).inicio, Tje = f(5).t("jesus"), Tfin = f(5).t("jesus") + 0.2;
export function dibuja(g, t) {
  p.fondo(g, "iglesia-amanecer", t, T0, Tfin, { z0: 1.1, z1: 1.04 });
  const u = su(tr(t, T0 + 0.3, Tje + 0.2));
  k.rayosLuz(g, t, 540, -200, 0, 600, 1500, 0.6 * u);
  g.save(); g.globalAlpha = u; k.brillo(g, 540, 640, 300, "255,240,200", 0.8);
  g.fillStyle = "#fff6e0"; g.fillRect(528, 520, 24, 240); g.fillRect(470, 580, 140, 24); g.restore();
  p.virgen(g, t, 540, 1900, 0.95, { cara: k.expresion("ora", "ora arriba", u), inclina: 0.04 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
