import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../padre.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «…y los sueños que todavía no he logrado cumplir.» Fundido: en una colina de noche mira las estrellas; una burbuja con la casa de sus sueños flota lejos, sin alcanzarla.
export const desde = (vv) => vv.frase(8).t("y");
export const entrada = "fundido";
const T0 = f(8).t("y"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.fondo(g, "cielo-estrellado", t, T0, Tfin, { z0: 1.0, z1: 1.06 });
  g.fillStyle = "#141626"; g.beginPath(); g.moveTo(0, 1600); g.quadraticCurveTo(400, 1480, 1080, 1620); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.fill();
  const s = p.ella(g, t, 340, 1700, 0.95, { cara: k.expresion("esperanza", "triste", su(tr(t, f(8).t("todavia"), f(8).t("cumplir")))), pose: { izq: [-122, 272], der: [200, -150] }, giro: 0.4, semilla: 13 });
  const lejos = su(tr(t, f(8).t("todavia"), Tfin));
  p.sueno(g, t, mz(620, 820, lejos), mz(900, 620, lejos) + Math.sin(t * 1.5) * 15, mz(170, 110, lejos), su(tr(t, T0, f(8).t("suenos"))));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
