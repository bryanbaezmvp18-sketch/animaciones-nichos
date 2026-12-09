import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «pero jamás dejarán de estar presentes en mis oraciones.» Zoom a la capilla: la madre, de rodillas, ora con la foto de
// sus hijos entre las velas; sube la luz.
export const desde = (vv) => vv.frase(10).t("pero");
export const entrada = "zoom";
const T0 = f(10).t("pero"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  p.fondo(g, "capilla-vitral", t, T0, Tfin, { z0: 1.12, z1: 1.04 });
  const u = su(tr(t, T0 + 0.3, Tfin));
  k.rayosLuz(g, t, 540, -200, 0, 800, 1900, 0.4 + 0.4 * u);
  Q(g, t, M.MADRE, 380, 1880, 1.1, { postura: "arrodillada", cara: "ora", pose: "orando", giro: 0.3, luz: 0.6 * u, semilla: 21 });
  k.objeto(g, "mesa", 790, 1900, 0.6, { ancho: 380 });
  k.objeto(g, "foto-marco", 790, 1740, 0.75);
  k.objeto(g, "vela", 650, 1750, 0.6, { t }); k.objeto(g, "vela", 930, 1750, 0.6, { t: t + 1 });
  k.particulas(g, t, { tipo: "chispas", n: 20, al: u });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
