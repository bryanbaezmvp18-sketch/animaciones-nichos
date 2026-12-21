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
// «y las noches en las que ha sentido que no puede más.» Fundido a su cuarto de noche: no puede dormir, sentada en la
// cama con la cara entre las manos; el reloj marca la madrugada y su batería se vacía hasta el rojo en «no puede más».
export const desde = (vv) => vv.frase(5).t("y");
export const entrada = "fundido";
const T0 = f(5).t("y"), Tno = f(5).t("no"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1300, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    p.fondo(g, "dormitorio-noche", t, T0, Tfin, { z0: 1.05, z1: 1.08 });
    ella(g, t, 540, 1880, 1.1, { postura: "sentada", silla: false, cara: k.expresion("triste", "llora", su(tr(t, Tno - 0.5, Tno + 0.3))), pose: k.poseFrente("abajo", "cara en las manos", su(tr(t, Tno - 0.4, Tno + 0.2))) });
  });
  p.bateria(g, 800, 1000, 1.1, mz(0.55, 0.03, su(tr(t, T0 + 0.3, Tno + 0.6))), su(tr(t, T0 + 0.1, T0 + 0.5)));
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
