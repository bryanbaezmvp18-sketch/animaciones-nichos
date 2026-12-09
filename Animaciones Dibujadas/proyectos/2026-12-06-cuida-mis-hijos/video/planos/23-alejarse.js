import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «y alejarse de mis brazos,» Barrido a la puerta de la casa: el hijo se va con su maleta; la madre lo despide.
export const desde = (vv) => vv.frase(10).t("y");
export const entrada = "barrido";
const T0 = f(10).t("y"), Tfin = f(10).t("pero");
export function dibuja(g, t) {
  p.fondo(g, "casa-humilde", t, T0, Tfin, { z0: 1.05, z1: 1.1 });
  const c = k.camina(t, T0, Tfin + 0.4, 620, 900);
  Q(g, t, M.HIJO, c.x, 1840, 0.85, { cara: "sonrie", pose: "saluda", paso: c.paso, giro: c.giro, semilla: 9 });
  k.objeto(g, "maleta", c.x + 130, 1840, 0.55);
  Q(g, t, M.MADRE, 280, 1900, 1.1, { cara: "triste", pose: "saluda", giro: 0.4, semilla: 21 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
