import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../noche.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «…estén cerca o lejos.» Barrido: dos casitas en la noche, una cerca y otra muy lejos; corazones de luz viajan de una a la otra.
export const desde = (vv) => vv.frase(5).t("esten");
export const entrada = "barrido";
const T0 = f(5).t("esten"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#1f2442", "#07080f");
  p.titilan(g, t, { n: 50, y0: 0, y1: 1300 });
  g.fillStyle = "#141626"; g.beginPath(); g.moveTo(0, 1560); g.quadraticCurveTo(540, 1380, 1080, 1480); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.fill();
  p.casita(g, 280, 1560, 1.25, 1);
  p.casita(g, 860, 1460, 0.6, 1);
  p.corazonesViajan(g, t, [[280, 1330], [300, 1360], [260, 1350]], [860, 1340], tr(t, T0 + 0.1, Tfin - 0.2), 30);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
