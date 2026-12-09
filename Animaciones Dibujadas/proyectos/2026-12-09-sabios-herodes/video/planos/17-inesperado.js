import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../herodes.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Pero aquella noche ocurrió algo inesperado.» Fundido: el campamento de los sabios de noche; las tiendas se apagan, una nube tapa la luna… y en «inesperado» un rayo de luz cae sobre una tienda.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "fundido";
const T0 = f(9).inicio, Tfin = f(10).inicio;
export function dibuja(g, t) {
  p.cieloNoche(g, t, { a: "#1a1840", b: "#06050c", n: 100 });
  g.fillStyle = "#fff8e6"; g.beginPath(); g.arc(800, 420, 60, 0, Math.PI * 2); g.fill();
  const nu = ap(t, T0, f(9).t("ocurrio")); g.fillStyle = "#2a2840"; for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(mz(1300, 760, nu) + i * 70, 420 + (i % 2) * 30, 110, 60, 0, 0, Math.PI * 2); g.fill(); }
  p.dunas(g, t, 0);
  const l = ap(t, f(9).t("inesperado") - 0.2, f(9).t("inesperado") + 0.2);
  p.tienda(g, t, 280, 1640, 0.6, 0.2); p.tienda(g, t, 760, 1700, 0.75, 0.2 + 0.8 * l);
  if (l > 0) { k.haz(g, 760, 0, 1500, "255,240,200", l, 160); k.brillo(g, 760, 1500, 400, "255,240,200", l); }
  p.velo(g);
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.5 });
}
