import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «¡El Niño Jesús estaba en peligro de muerte!» El Niño duerme en el pesebre con su luz dorada… y una sombra enorme con corona avanza sobre la pared; con «muerte» la luz late en rojo.
export const desde = 0;
const T0 = 0, Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#4a3424", "#120a06");
  const s = ap(t, 0.2, f(1).t("muerte"));
  p.zoomEn(g, 540, 1300, mz(1.25, 1.05, su(tr(t, 0, Tfin))), () => {
    p.sombraRey(g, t, mz(1400, 760, s), 1500, 1.7, 0.85 * s);
    k.luzCalida(g, 540, 1350, 600, 0.9 - 0.4 * s);
    k.objeto(g, "pesebre", 540, 1550, 2.8);
    k.brillo(g, 520, 1380, 200, "255,240,200", 0.7);
  });
  const r = ap(t, f(1).t("muerte") - 0.1, f(1).t("muerte") + 0.25) * (0.6 + 0.4 * Math.sin(t * 9)) * (1 - ap(t, Tfin - 0.35, Tfin - 0.12));
  if (r > 0) { g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = `rgba(255,70,70,${0.5 * r})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
