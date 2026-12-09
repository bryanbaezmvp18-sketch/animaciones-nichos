import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «renueva mis fuerzas y» Barrido al amanecer: su batería se llena de verde y él estira los brazos con energía.
export const desde = (vv) => vv.frase(7).t("renueva");
export const entrada = "barrido";
const T0 = f(7).t("renueva"), Tfin = f(7).t("llena");
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.08, z1: 1.14 });
  const u = su(tr(t, T0, Tfin - 0.1));
  p.el(g, t, 540, 1880, 1.2, { cara: k.expresion("sonrie", "feliz", u), pose: k.poseFrente("abajo", "manos al cielo", u), luz: u, semilla: 2 });
  p.bateria(g, 540, 800, 1.3, mz(0.1, 1, u), 1);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
