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
// «porque Tú caminas a su lado.» Barrido al campo de trigo: ella y la figura de luz caminan juntos hacia nosotros por el
// camino; la cámara retrocede con ellos.
export const desde = (vv) => vv.frase(7).t("porque");
export const entrada = "barrido";
const T0 = f(7).t("porque"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  const z = mz(1.0, 1.1, su(tr(t, T0, Tfin)));
  p.zoomEn(g, 540, 1500, z, () => {
    p.fondo(g, "campo-trigo", t, T0, Tfin, { z0: 1.12, z1: 1.04 });
    p.luzJesus(g, t, 690, 1860, 1.1, 1, { paso: (t - T0) * 3.5, giro: -0.15 });
    ella(g, t, 390, 1870, 1.05, { cara: "feliz", pose: "abajo", giro: 0.15, paso: (t - T0) * 3.5 + 1.5, luz: 0.4 });
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
