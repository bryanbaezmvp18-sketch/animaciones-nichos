import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../padre.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «Que Dios te bendiga hoy y siempre. Amén.» Destello: de vuelta al campo bajo el cielo abierto (como al principio), ella con los brazos al cielo y la luz cayendo; AMÉN.
export const desde = (vv) => vv.frase(15).inicio;
export const entrada = "destello";
const T0 = f(15).inicio, Tfin = v.duracion;
export function dibuja(g, t) {
  p.fondo(g, "cielo-nubes", t, T0, Tfin, { z0: 1.0, z1: 1.3, y0: 1100, y1: 800 });
  k.rayosLuz(g, t, 540, -100, 0, 800, 1700, 0.8);
  k.brillo(g, 540, 200, 900, "255,236,200", 0.7);
  p.ella(g, t, 540, mz(1960, 2150, su(u(t))), mz(1.2, 1.4, su(u(t))), { cara: "feliz", pose: k.poseFrente("orando", "manos al cielo", su(tr(t, T0, f(15).t("bendiga")))), semilla: 25 });
  p.corazonesSuben(g, t, 540, 1200, tr(t, f(15).t("siempre") - 0.3, Tfin));
  p.dorado(g, 0.2);
  k.palabraAnimada(g, "AMÉN", 540, 1000, t, f(15).t("amen") - 0.02, { tam: 150 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
