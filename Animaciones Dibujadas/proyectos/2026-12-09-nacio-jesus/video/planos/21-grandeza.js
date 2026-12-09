import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../navidad.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Porque aquella noche, según la fe cristiana, Dios nos recordó» Barrido vertical: la cámara se aleja del establo hacia arriba hasta ver el cielo inmenso, con la estrella brillando sobre el pequeño Belén.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "barrido-v";
const T0 = f(11).inicio, Tfin = f(11).t("que");
export function dibuja(g, t) {
  const z = mz(2.2, 0.85, ap(t, T0, Tfin));
  p.zoomEn(g, 540, 1500, z, () => {
    p.cieloNoche(g, t, { n: 150 });
    g.fillStyle = "#120c18"; g.fillRect(-1000, 1600, 3080, 1200);
    p.establo(g, t, 540, 1610, 0.5, 1);
    for (let i = 0; i < 8; i++) { const x = -300 + i * 220; if (Math.abs(x - 540) > 150) { g.fillStyle = "#1e1624"; g.fillRect(x, 1540 - (i % 3) * 30, 120, 70 + (i % 3) * 30); } }
  });
  p.estrellaBelen(g, t, 540, mz(1000, 400, ap(t, T0, Tfin)), 70, 1);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.5 });
}
