import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «no es lo que pueda pasarles a ellas,» Barrido a la calle: le llueve encima y a ella no le importa; sigue serena.
export const desde = (vv) => vv.frase(1).t("no");
export const entrada = "barrido";
const T0 = f(1).t("no"), Tfin = f(1).t("sino");
export function dibuja(g, t) {
  p.fondo(g, "calle-dia", t, T0, Tfin, { z0: 1.05, z1: 1.12, tinteAl: 0 });
  Q(g, t, M.MADRE, 540, 1880, 1.15, { cara: "paz", pose: "abajo", semilla: 21 });
  k.objeto(g, "nube", 540, 620, 1.0, { t, gris: true });
  k.objeto(g, "lluvia", 540, 1500, 1.1, { t, ancho: 520, alto: 800 });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
