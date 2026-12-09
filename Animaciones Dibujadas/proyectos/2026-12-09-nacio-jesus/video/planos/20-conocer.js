import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../navidad.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…ellos fueron a conocer al pequeño Jesús.» Fundido: los pastores caminan con su farol y sus ovejas siguiendo la estrella hacia el establo.
export const desde = (vv) => vv.frase(10).t("ellos");
export const entrada = "fundido";
const T0 = f(10).t("ellos"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  p.cieloNoche(g, t);
  p.estrellaBelen(g, t, 860, 520, 45, 1);
  g.fillStyle = "#1a1a24"; g.beginPath(); g.moveTo(0, 1550); g.quadraticCurveTo(540, 1480, 1080, 1520); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.fill();
  p.establo(g, t, 880, 1530, 0.7, 1);
  const x = mz(250, 520, u(t)), pa = t * 4;
  const s = p.fig(g, t, p.PASTOR, x, 1840, 0.9, { cara: "feliz", pose: { izq: [-122, 272], der: [150, 40] }, giro: 0.4, paso: pa });
  k.objeto(g, "lampara", s.manoDer[0], s.manoDer[1] + 40, 0.6); k.luzCalida(g, s.manoDer[0], s.manoDer[1], 300, 0.8);
  p.fig(g, t, p.PASTOR, x - 200, 1840, 0.85, { cara: "sonrie", pose: "abajo", giro: 0.4, paso: pa + 1, semilla: 9 });
  k.objeto(g, "oveja", x - 350, 1860, 1.0); k.objeto(g, "oveja", x + 150, 1870, 0.9);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
