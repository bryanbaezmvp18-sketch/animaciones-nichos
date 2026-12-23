import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «En medio de la oscuridad, abandonaron su hogar…» Fundido: de noche, la puerta de la casa se abre despacio; sale la familia con un farol y el burrito.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "fundido";
const T0 = f(8).inicio, Tfin = f(8).t("emprendieron");
export function dibuja(g, t) {
  p.cieloNoche(g, t, { a: "#141836", b: "#05060c" });
  p.luna(g, t, 860, 360, 55, 0.7);
  g.fillStyle = "#1a1420"; g.fillRect(0, 1650, 1080, 270);
  g.fillStyle = "#3a2c30"; g.fillRect(140, 900, 800, 760); g.fillStyle = "#2a1e22"; g.fillRect(120, 860, 840, 50);
  const ab = ap(t, T0, f(8).t("abandonaron"));
  g.fillStyle = "rgba(255,190,110,0.85)"; g.fillRect(420, 1200, 240, 450); g.fillStyle = "#4a3020"; g.fillRect(420, 1200, 240 * (1 - ab * 0.85), 450);
  const x = mz(560, 820, ap(t, f(8).t("abandonaron"), Tfin)), pa = t * 5;
  if (ab > 0.3) { g.save(); g.globalAlpha = su(tr(ab, 0.3, 0.75)); k.objeto(g, "burro", x + 200, 1780, 1.1); p.fig(g, t, p.MARIA, x + 40, 1810, 0.8, { cara: "preocupada", pose: "sostiene", bebe: { cara: "paz" }, giro: 0.4, paso: pa + 1 }); const s = p.fig(g, t, p.JOSE, x - 120, 1810, 0.85, { cara: "preocupada", pose: { izq: [-122, 272], der: [150, 40] }, giro: 0.4, paso: pa }); k.objeto(g, "lampara", s.manoDer[0], s.manoDer[1] + 40, 0.55); k.luzCalida(g, s.manoDer[0], s.manoDer[1], 300, 0.8); g.restore(); }
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
