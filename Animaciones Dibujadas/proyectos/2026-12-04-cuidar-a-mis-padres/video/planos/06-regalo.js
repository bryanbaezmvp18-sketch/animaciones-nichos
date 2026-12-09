import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «regalos más valiosos de la vida.» Destello: un regalo enorme se abre en «valiosos» y de él sale, entre luz, la foto
// de sus padres.
export const desde = (vv) => vv.frase(2).t("regalos");
export const entrada = "destello";
const T0 = f(2).t("regalos"), Tva = f(2).t("valiosos"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.55, z0: 1.1, z1: 1.15 });
  const u = su(tr(t, Tva - 0.2, Tva + 0.5)), sube = k.entra(tr(t, Tva, Tva + 0.8));
  k.rayosLuz(g, t, 540, 1350, -Math.PI / 2, 500 * u, 1300, 0.7 * u);
  k.brillo(g, 540, 1300, 700, "255,214,150", 0.7 * u);
  p.fotoPadres(g, t, 540, mz(1380, 1000, sube), mz(0.6, 2.1, sube), 0.6 * u);
  p.regalo(g, 540, 1460 + 60 * u, 3.2 * (1 + 0.04 * Math.sin(t * 9) * (1 - u)), Math.sin(t * 12) * 0.03 * (1 - u));
  if (u > 0.01) { const az = k.azar(5); for (let i = 0; i < 40; i++) k.brillo(g, 540 + (az() - 0.5) * 700 * u, 1300 - az() * 900 * u, 12, "255,236,190", u * az()); }
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.5 });
}
