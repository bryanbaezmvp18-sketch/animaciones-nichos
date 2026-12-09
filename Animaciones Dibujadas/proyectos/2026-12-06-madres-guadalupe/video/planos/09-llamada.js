import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «y por quienes esperan una llamada para saber que está bien.» Barrido: la madre espera junto al celular; entra la
// llamada de su hijo y, al «bien», sonríe.
export const desde = (vv) => vv.frase(3).t("quienes") - 0.2;
export const entrada = "barrido";
const T0 = f(3).t("quienes") - 0.2, Tl = f(3).t("llamada"), Tb = f(3).t("bien"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-dia", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const ub = su(tr(t, Tb - 0.2, Tb + 0.4));
  Q(g, t, M.MADRE, 300, 1900, 1.05, { cara: k.expresion("preocupada", "feliz", ub), pose: t < Tb ? "manos al pecho" : "mano al pecho", giro: 0.4, semilla: 21 });
  const ent = k.entra(tr(t, Tl - 0.4, Tl + 0.2));
  if (ent > 0) p.celularGrande(g, t, 760, 1040, 0.85 * ent, t < Tb ? "llamada" : "habla", 0, "Mi hijo ❤");
  k.brillo(g, 760, 1040, 500, "255,230,170", 0.3 * ub);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
