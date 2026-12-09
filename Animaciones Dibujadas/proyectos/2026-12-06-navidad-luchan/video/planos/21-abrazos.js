import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «Señor, que este diciembre haya más abrazos sinceros,» Barrido: mamá e hija se abrazan fuerte junto al árbol.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "barrido";
const T0 = f(10).inicio, Tfin = f(10).t("corazones") - 0.26;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  p.luces(g, t, 600, 1);
  p.arbol(g, t, 870, 1600, 0.75, 1);
  k.abrazoLado(g, t, { ...p.MAMI }, { ...p.ELLA }, 480, 1860, 1.1, { caraA: "paz", caraB: "llora", juntos: su(tr(t, T0, T0 + 0.8)), luz: 0.5 });
  p.nieve(g, t, 0.4, 30);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
