import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Y si algún día ya no estoy a su lado,» Barrido a la sala: el hijo, ya hombre, mira la foto de su madre; a su lado, la
// madre se desvanece en luz.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido";
const T0 = f(7).inicio, Tfin = f(7).t("que");
export function dibuja(g, t) {
  p.fondo(g, "sala-dia", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const d = su(tr(t, T0 + 0.3, Tfin));
  g.save(); g.globalAlpha *= 1 - 0.85 * d; Q(g, t, M.MADRE, 300, 1880, 1.05, { cara: "paz", pose: "mano al pecho", giro: 0.4, luz: d, semilla: 21 }); g.restore();
  k.brillo(g, 300, 1300, 400, "255,236,200", 0.4 * d);
  Q(g, t, M.HIJO, 700, 1880, 1.1, { cara: "triste", pose: "sostiene", giro: -0.3, semilla: 9 });
  k.objeto(g, "foto-marco", 700, 1500, 0.8);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
