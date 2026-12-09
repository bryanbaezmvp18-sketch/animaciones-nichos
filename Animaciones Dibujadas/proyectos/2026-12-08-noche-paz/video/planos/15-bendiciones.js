import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../noche.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «Y si recibí bendiciones, enséñame a agradecerlas.» Destello: la mesa de la cena con su esposa y su hija, el pan y la vela; corazones suben y en «agradecerlas» juntan las manos para dar gracias.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "destello";
const T0 = f(8).inicio, Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.fondo(g, "comedor-noche", t, T0, Tfin, { z0: 1.1, z1: 1.04, oscuro: 0.15 });
  const ora = su(tr(t, f(8).t("ensename"), f(8).t("agradecerlas")));
  const pose = k.poseFrente("abajo", "orando", ora);
  p.quien(g, t, p.ESPOSA, 230, 1700, 0.95, { postura: "sentada", silla: false, cara: k.expresion("sonrie", "ora", ora), pose, giro: 0.3, semilla: 15 });
  p.quien(g, t, p.HIJA, 840, 1700, 0.95, { postura: "sentada", silla: false, cara: k.expresion("feliz", "ora", ora), pose, giro: -0.3, semilla: 16 });
  p.el(g, t, 540, 1640, 1.0, { postura: "sentada", silla: false, cara: k.expresion("sonrie", "ora", ora), pose, semilla: 17 });
  g.fillStyle = "#6a3e22"; g.fillRect(-100, 1560, 1280, 40); g.fillStyle = "#3a2214"; g.fillRect(-100, 1600, 1280, 400);
  k.objeto(g, "pan", 420, 1540, 1.0); k.objeto(g, "uvas", 680, 1540, 0.9); m.vela(g, t, 540, 1560, 1.0, 1, 1);
  p.corazonesSuben(g, t, 540, 1300, tr(t, f(8).t("bendiciones") - 0.2, Tfin));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
