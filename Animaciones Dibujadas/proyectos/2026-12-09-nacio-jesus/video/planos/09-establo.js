import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../navidad.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Y fue allí, en medio de la humildad,» Fundido: la cámara entra despacio a un establo sencillo, con el burro, la vaca y las ovejas; paja que flota en la luz.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "fundido";
const T0 = f(4).inicio, Tfin = f(4).t("donde");
export function dibuja(g, t) {
  p.fondo(g, "pesebre-belen", t, T0, Tfin, { z0: 1.0, z1: 1.15, oscuro: 0.25 });
  k.objeto(g, "oveja", 220, 1760, 1.6); k.objeto(g, "oveja", 880, 1780, 1.4); k.objeto(g, "burro", 160, 1600, 1.8);
  const az = k.azar(4); for (let i = 0; i < 30; i++) { const x = az() * 1080, y = (az() * 1920 + t * 20) % 1920; k.brillo(g, x + Math.sin(t + i) * 30, y, 8, "255,214,150", 0.6); }
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
