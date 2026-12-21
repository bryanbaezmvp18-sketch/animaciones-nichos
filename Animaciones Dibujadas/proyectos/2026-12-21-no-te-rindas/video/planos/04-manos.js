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
// «tus manos a esa persona» Zoom al cielo: dos manos de luz enormes se juntan y la sostienen a ella, pequeña y
// sentada, encogida, en su palma; ella levanta la cara.
export const desde = (vv) => vv.frase(4).t("tus");
export const entrada = "zoom";
const T0 = f(4).t("tus"), Tpe = f(4).t("persona"), Tfin = f(4).t("que");
export function dibuja(g, t) {
  const u = su(tr(t, T0, T0 + 0.7)), w2 = su(tr(t, Tpe - 0.2, Tfin));
  p.zoomEn(g, 540, 1200, mz(1.12, 1.0, su(tr(t, T0, Tfin))), () => {
    p.fondo(g, "cielo-nubes", t, T0, Tfin, { z0: 1.05, z1: 1.1, oscuro: 0.25, tinte: "255,170,110", tinteAl: 0.35 });
    k.rayosLuz(g, t, 540, -200, 0, 700, 1800, 0.5);
    k.brillo(g, 540, 1300, 700, "255,226,170", 0.6 * u);
    ella(g, t, 540, 1360, 0.75, { postura: "sentada", silla: false, cara: k.expresion("triste", "paz", w2), pose: k.poseFrente("se abraza", "manos al pecho", w2), luz: 0.6 });
    m.manoLuz(g, mz(120, 400, u), 1560, 2.3, -0.55, u);
    m.manoLuz(g, mz(960, 680, u), 1560, 2.3, 0.55, u);
  });
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.4 });
}
