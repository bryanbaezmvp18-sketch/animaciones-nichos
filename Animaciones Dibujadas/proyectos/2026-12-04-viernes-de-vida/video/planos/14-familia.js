import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Cuida a mi familia,» Barrido a la sala: abraza a su esposa y su hija.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido";
const T0 = f(7).inicio, Tfin = f(7).t("renueva");
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  k.abrazoLado(g, t, { ...p.EL }, { ...p.ESPOSA }, 520, 1850, 1.0, { caraA: "sonrie", caraB: "feliz", juntos: su(tr(t, T0, T0 + 0.6)) });
  Q(g, t, p.HIJA, 540, 1880, 0.85, { cara: "ríe", pose: "brazos abiertos", semilla: 19 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
