import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Y mientras todos dormían,» Fundido: Belén de noche; las ventanas se apagan una a una y salen zetas de sueño.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "fundido";
const T0 = f(2).inicio, Tfin = f(2).t("un");
export function dibuja(g, t) {
  p.cieloNoche(g, t, { n: 120 });
  p.luna(g, t, 820, 380, 70);
  g.fillStyle = "#1a1420"; g.fillRect(0, 1560, 1080, 360);
  const ap_ = tr(t, T0, f(2).t("dormian") + 0.4);
  [[200, 1580, 0.9], [540, 1620, 1.1], [870, 1590, 0.95]].forEach(([x, y, s], i) => { p.casita(g, x, y, s, 1 - su(tr(ap_, i * 0.25, i * 0.25 + 0.35))); p.zzz(g, t, x + 80, y - 380 * s, su(tr(ap_, i * 0.25 + 0.2, i * 0.25 + 0.5))); });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
