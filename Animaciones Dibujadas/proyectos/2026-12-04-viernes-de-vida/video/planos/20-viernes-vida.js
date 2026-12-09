import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Gracias por otro viernes de vida.» Destello a la playa al atardecer: abre los brazos al sol; en «viernes», VIERNES
// en letras de luz y confeti.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "destello";
const T0 = f(9).inicio, Tvi = f(9).t("viernes"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  p.fondo(g, "playa-atardecer", t, T0, Tfin, { z0: 1.1, z1: 1.04 });
  const u = su(tr(t, T0, T0 + 0.8));
  k.rayosLuz(g, t, 540, 900, -Math.PI / 2, 700, 1200, 0.5);
  p.el(g, t, 540, 1880, 1.15, { cara: "feliz", pose: k.poseFrente("mano al pecho", "brazos abiertos", u), luz: 0.8, semilla: 2 });
  k.palabraAnimada(g, "VIERNES", 540, 760, t, Tvi - 0.05, { tam: 170 });
  p.confeti(g, t, 0, 500, 1080, 1400, su(tr(t, Tvi, Tvi + 0.3)), Tvi);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
