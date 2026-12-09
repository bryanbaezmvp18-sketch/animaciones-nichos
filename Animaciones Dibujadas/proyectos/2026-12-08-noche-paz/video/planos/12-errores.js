import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../noche.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «Señor, si hoy cometí errores,» Fundido: en la oficina de noche, se le cae la taza y se rompen sus papeles; se lleva la mano al pecho, arrepentido.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "fundido";
const T0 = f(6).inicio, Tfin = f(6).t("dame");
export function dibuja(g, t) {
  p.fondo(g, "oficina-noche", t, T0, Tfin, { z0: 1.04, z1: 1.12, oscuro: 0.2 });
  p.el(g, t, 420, 1800, 1.1, { cara: k.expresion("neutra", "triste", su(tr(t, f(6).t("cometi"), f(6).t("errores")))), pose: k.poseFrente("abajo", "mano al pecho", su(tr(t, f(6).t("errores"), f(6).t("errores") + 0.4))), semilla: 12 });
  g.fillStyle = "#4a3424"; g.fillRect(560, 1460, 600, 36); g.fillStyle = "#2a1e16"; g.fillRect(600, 1496, 40, 400); g.fillRect(1000, 1496, 40, 400);
  const cae = tr(t, f(6).t("cometi"), f(6).t("errores") + 0.2);
  k.objeto(g, "taza", 800 + cae * 60, 1420 + cae * cae * 440, 0.9, { rot: cae * 2.2 });
  for (let i = 0; i < 4; i++) k.objeto(g, "carta", 700 + i * 80 + cae * (i - 1.5) * 90, 1450 + cae * (200 + i * 60), 0.6, { rot: cae * (i - 1.5) });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
