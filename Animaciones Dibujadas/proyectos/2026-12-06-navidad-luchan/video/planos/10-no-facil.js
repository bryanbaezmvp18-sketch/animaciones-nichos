import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «aunque la vida no esté siendo fácil.» Barrido: el papá, cansado, se agacha y abraza a su hija; sonríe.
export const desde = (vv) => vv.frase(4).t("aunque");
export const entrada = "barrido";
const T0 = f(4).t("aunque"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.fondo(g, "casa-humilde", t, T0, Tfin, { z0: 1.1, z1: 1.16 });
  const u = su(tr(t, T0 + 0.2, Tfin - 0.4));
  k.abrazoLado(g, t, { ...p.EL }, { ...p.HIJA }, 540, 1860, 1.1, { caraA: k.expresion("cansada", "paz", u), caraB: "feliz", juntos: su(tr(t, T0, T0 + 0.6)) });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
