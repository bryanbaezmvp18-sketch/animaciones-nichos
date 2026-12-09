import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../navidad.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «¡La noche en que nació Jesús,» Fotograma 0: una estrella enorme cruza el cielo a toda velocidad con su estela, la cámara la persigue y se detiene sobre los tejados de Belén.
export const desde = 0;
const T0 = 0, Tfin = f(1).t("el");
export function dibuja(g, t) {
  const c = su(tr(t, 0, 1.4));
  p.zoomEn(g, 540, 960, mz(1.3, 1.0, c), () => {
    p.cieloNoche(g, t, { n: 110 });
    const sx = mz(120, 620, c), sy = mz(260, 560, c);
    p.estrellaBelen(g, t, sx, sy, 60, 1, { estela: [sx - 700 * (1 - c * 0.7), sy - 300 * (1 - c * 0.7)] });
    k.haz(g, 620, 600, 1650, "255,226,150", 0.4 * ap(t, 1.0, 1.6), 90);
    g.fillStyle = "#120c18"; g.beginPath(); g.moveTo(-200, 1500); for (let i = 0; i < 9; i++) { const x = -200 + i * 190; g.lineTo(x, 1420 - (i % 3) * 60); g.lineTo(x + 120, 1420 - (i % 3) * 60); g.lineTo(x + 120, 1460); } g.lineTo(1400, 1500); g.lineTo(1400, 2200); g.lineTo(-200, 2200); g.fill();
    p.establo(g, t, 620, 1660, 1.0, ap(t, 1.0, 1.6));
  });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.6 });
}
