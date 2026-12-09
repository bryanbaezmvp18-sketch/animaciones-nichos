import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../herodes.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Lejos de Belén, unos sabios de Oriente…» Barrido: el desierto de Oriente de noche, con sus tiendas iluminadas; las dunas pasan en capas.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "barrido";
const T0 = f(2).inicio, Tfin = f(2).t("sabios");
export function dibuja(g, t) {
  p.cieloNoche(g, t, { a: "#2a2050", b: "#0a0818", n: 120 });
  k.brillo(g, 860, 420, 160, "255,250,230", 0.9); g.fillStyle = "#fff8e6"; g.beginPath(); g.arc(860, 420, 60, 0, Math.PI * 2); g.fill();
  p.zoomEn(g, 540, 1400, mz(1.15, 1.0, su(u(t))), () => {
    p.dunas(g, t, t * 0.4);
    p.tienda(g, t, 300, 1560, 0.55, 0.5 + 0.3 * Math.sin(t * 3)); p.tienda(g, t, 760, 1620, 0.7, 0.6); p.tienda(g, t, 540, 1720, 0.5, 0.7);
  });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
