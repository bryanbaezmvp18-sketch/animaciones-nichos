import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «Porque la Navidad no se mide por los regalos debajo del árbol,» Barrido: un árbol con montones de regalos, que
// pierden el color.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "barrido";
const T0 = f(9).inicio, Tar = f(9).t("arbol"), Tfin = f(9).t("sino");
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  p.arbol(g, t, 540, 1620, 1.0, 1);
  const az = k.azar(5);
  for (let i = 0; i < 8; i++) { const c = k.entra(tr(t, T0 + i * 0.2, T0 + i * 0.2 + 0.3)); if (c > 0) p.regalo(g, 160 + az() * 760, mz(1300, 1720 + az() * 140, c), 1.1 + az() * 0.8, (az() - 0.5) * 0.4); }
  p.gris(g, 0.7 * su(tr(t, Tar - 0.3, Tfin)));
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
