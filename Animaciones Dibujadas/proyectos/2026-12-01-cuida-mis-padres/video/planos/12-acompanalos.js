import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const PA = p.PAPA, MA = p.MAMI;
// «…y acompáñalos en cada momento.» Barrido al comedor: sus padres comen juntos y una figura de luz está con ellos.
export const desde = (vv) => vv.frase(5).t("y");
export const entrada = "barrido";
const T0 = f(5).t("y"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.fondo(g, "comedor-noche", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = su(tr(t, T0 + 0.3, T0 + 1.2));
  p.figuraLuz(g, t, 540, 1700, 0.95, u, { postura: "sentada", silla: false, pose: "manos al pecho" });
  Q(g, t, PA, 300, 1700, 0.95, { postura: "sentada", silla: false, cara: "sonrie", pose: "come", giro: 0.3, semilla: 4 });
  Q(g, t, MA, 790, 1700, 0.92, { postura: "sentada", silla: false, cara: "sonrie", pose: { izq: [-80, 220], der: [80, 220] }, giro: -0.3, semilla: 5 });
  g.fillStyle = "#6a3e22"; g.fillRect(-100, 1560, 1280, 36); g.fillStyle = "#3a2214"; g.fillRect(-100, 1596, 1280, 500);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
