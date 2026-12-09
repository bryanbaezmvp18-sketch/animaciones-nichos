import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «por ese padre preocupado» Barrido al pasillo: el papá camina de un lado a otro, con la mano en la cintura.
export const desde = (vv) => vv.frase(3).t("ese") - 0.2;
export const entrada = "barrido";
const T0 = f(3).t("ese") - 0.2, Tfin = f(3).t("y");
export function dibuja(g, t) {
  p.fondo(g, "hospital-pasillo", t, T0, Tfin, { z0: 1.1, z1: 1.18 });
  const c = k.camina(t, T0, Tfin, 360, 720);
  Q(g, t, M.PADRE, c.x, 1880, 1.15, { cara: "preocupada", pose: "en la cintura", paso: c.paso, giro: c.giro, semilla: 4 });
  k.objeto(g, "reloj", 820, 520, 0.7, { t, rapido: 6 });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
