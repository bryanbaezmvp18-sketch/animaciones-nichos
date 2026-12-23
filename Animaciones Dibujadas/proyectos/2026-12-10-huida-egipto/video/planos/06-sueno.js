import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Aquella noche, un ángel se apareció en sueños a José y le dijo:» Fundido: José duerme sentado junto a la pared; una nube de sueño se abre sobre él y dentro aparece el ángel.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "fundido";
const T0 = f(4).inicio, Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.fondo(g, "pesebre-belen", t, T0, Tfin, { z0: 1.05, z1: 1.12, oscuro: 0.65 });
  p.fig(g, t, p.JOSE, 330, 1830, 1.0, { postura: "sentada", silla: false, cara: "ora", pose: "manos al pecho", inclina: 0.15 });
  p.zzz(g, t, 470, 1150, 1 - ap(t, f(4).t("angel") - 0.2, f(4).t("angel") + 0.3));
  const n = ap(t, f(4).t("angel") - 0.3, f(4).t("aparecio") + 0.2);
  for (const [x, y, r] of [[420, 1250, 30], [480, 1170, 45]]) { g.fillStyle = `rgba(240,236,255,${0.5 * n})`; g.beginPath(); g.arc(x, y, r * n, 0, Math.PI * 2); g.fill(); }
  g.save(); g.globalAlpha = n; g.fillStyle = "rgba(240,236,255,0.22)"; for (const [x, y, r] of [[700, 820, 330], [520, 900, 200], [880, 900, 200], [700, 600, 220]]) { g.beginPath(); g.arc(x, y, r * n, 0, Math.PI * 2); g.fill(); } g.restore();
  const an = ap(t, f(4).t("suenos") - 0.2, f(4).t("jose"));
  k.brillo(g, 700, 800, 380, "255,240,200", 0.7 * an);
  g.save(); g.globalAlpha *= an; p.fig(g, t, p.ANGEL, 700, 1080, 0.6, { cara: "paz", pose: "mano extendida", alas: 0.8, habla: ap(t, f(4).t("dijo") - 0.2, Tfin) * 0.8 }); g.restore();
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
