import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…y huye a Egipto, porque Herodes quiere matarlo».» Barrido: un mapa antiguo; desde Belén se dibuja la ruta hacia Egipto con un burrito que la recorre, y sobre Belén aparece una corona roja de peligro.
export const desde = (vv) => vv.frase(5).t("huye");
export const entrada = "barrido";
const T0 = f(5).t("huye"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  const B = [700, 700], E = [330, 1480];
  p.zoomEn(g, 540, 1000, mz(1.08, 1.0, u(t)), () => {
    p.mapaViaje(g, t, [["Belén", B[0], B[1]], ["Egipto", E[0], E[1] + 60], ["Nazaret", 780, 300]], [B, [640, 1000], [480, 1250], E], tr(t, T0, f(5).t("egipto") + 0.6), { icono: (g, x, y) => k.objeto(g, "burro", x, y + 40, 0.5) });
    const h = ap(t, f(5).t("herodes") - 0.1, f(5).t("matarlo"));
    if (h > 0) { g.save(); g.globalAlpha = h; p.corona(g, B[0], B[1] - 120, 0.6, Math.sin(t * 6) * 0.15, 1); g.globalCompositeOperation = "multiply"; g.fillStyle = "rgba(255,60,60,0.6)"; g.beginPath(); g.arc(B[0], B[1], 150 * h, 0, Math.PI * 2); g.fill(); g.restore(); }
  });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.3 });
}
