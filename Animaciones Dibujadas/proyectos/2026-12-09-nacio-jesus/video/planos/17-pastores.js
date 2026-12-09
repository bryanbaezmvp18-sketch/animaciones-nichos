import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../navidad.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Aquella noche, unos pastores recibieron una noticia sorprendente.» Barrido: en el campo, los pastores cuidan sus ovejas junto a la fogata… y de pronto el cielo se ilumina y miran hacia arriba sorprendidos.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "barrido";
const T0 = f(8).inicio, Tfin = f(9).inicio;
export function dibuja(g, t) {
  const l = ap(t, f(8).t("noticia") - 0.3, f(8).t("sorprendente") + 0.2);
  p.cieloNoche(g, t, { a: "#1c2350" });
  k.brillo(g, 540, 0, 1400, "255,240,200", 0.8 * l);
  g.fillStyle = "#1a1a24"; g.beginPath(); g.moveTo(0, 1500); g.quadraticCurveTo(540, 1420, 1080, 1500); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.fill();
  p.fogata(g, t, 540, 1680, 1.0);
  [[150, 1800, 1.3], [920, 1820, 1.4], [800, 1560, 1.0]].forEach(([x, y, s]) => k.objeto(g, "oveja", x, y, s));
  const cara = k.expresion("paz", "sorpresa", l), pose = k.poseFrente("abajo", "manos al cielo", l);
  p.fig(g, t, p.PASTOR, 300, 1800, 1.0, { cara, pose, giro: 0.3 });
  p.fig(g, t, p.PASTOR, 780, 1800, 0.95, { cara, pose, giro: -0.3, semilla: 9 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
