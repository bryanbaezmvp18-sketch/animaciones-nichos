import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import { puerta } from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «…cada decisión que tome» Corte: un cruce de caminos con un cartel de dos flechas; en «decisión» una se ilumina.
export const desde = (vv) => vv.frase(5).t("cada", 2);
export const entrada = "barrido";
const T0 = f(5).t("cada", 2), Tdec = f(5).t("decision"), Tfin = f(5).t("cada", 3);
const cam = (t) => ({ x: 541, y: mz(1150, 1050, su(tr(t, T0, Tfin))), z: mz(1.0, 1.15, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tdec + 0.1, 0.05) });
export function dibuja(g, t) {
  const c = cam(t);
  p.escenaCruce(g, t, c, 1, su(tr(t, Tdec, Tdec + 0.4)));
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
