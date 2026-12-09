import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../navidad.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «¡Un ángel les anunció que había nacido el Salvador!» Zoom: un ángel inmenso aparece en el cielo con los brazos abiertos y las alas batiendo; abajo, los pastores se arrodillan.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "zoom";
const T0 = f(9).inicio, Tfin = f(10).inicio;
export function dibuja(g, t) {
  p.cieloNoche(g, t, { a: "#4a4a8a", b: "#1a1a3a" });
  const a = ap(t, T0, f(9).t("angel") + 0.3);
  k.rayosLuz(g, t, 540, 600, 0, 1200, 1500, 0.8 * a, "255,240,200", 12);
  k.brillo(g, 540, 700, 1000, "255,240,200", 0.7 * a);
  g.save(); g.globalAlpha *= a; p.fig(g, t, p.ANGEL, 540, 1500, mz(1.1, 1.4, u(t)), { cara: "feliz", pose: "brazos abiertos", alas: 1.0, habla: 0.5 }); g.restore();
  g.fillStyle = "#1a1a24"; g.fillRect(0, 1640, 1080, 280);
  p.fig(g, t, p.PASTOR, 260, 1880, 0.7, { postura: "arrodillada", cara: "sorpresa", pose: "manos al pecho", giro: 0.4 });
  p.fig(g, t, p.PASTOR, 820, 1880, 0.7, { postura: "arrodillada", cara: "sorpresa", pose: "orando", giro: -0.4, semilla: 9 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.7, bokeh: 0.5 });
}
