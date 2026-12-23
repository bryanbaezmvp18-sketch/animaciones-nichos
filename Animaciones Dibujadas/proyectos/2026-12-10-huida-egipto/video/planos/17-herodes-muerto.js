import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Hasta que, tiempo después, un ángel anunció a José que Herodes había muerto.» Fundido: de noche en Egipto el ángel se aparece otra vez a José; en «muerto» la corona de Herodes cae en la arena y se apaga.
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "fundido";
const T0 = f(12).inicio, Tfin = f(13).inicio;
export function dibuja(g, t) {
  p.cieloNoche(g, t, { a: "#1a2050", b: "#060814" });
  p.piramide(g, 300, 1450, 0.7, "#2a2848", "#1c1a34"); p.piramide(g, 820, 1460, 0.5, "#2a2848", "#1c1a34");
  g.fillStyle = "#1c1824"; g.fillRect(0, 1450, 1080, 470);
  const an = ap(t, f(12).t("angel") - 0.3, f(12).t("anuncio"));
  k.brillo(g, 760, 900, 600, "255,240,200", 0.7 * an);
  g.save(); g.globalAlpha *= an; p.fig(g, t, p.ANGEL, 760, 1500, 0.85, { cara: "sonrie", pose: "mano extendida", alas: 0.8, giro: -0.3, habla: 0.6 }); g.restore();
  p.fig(g, t, p.JOSE, 300, 1820, 0.95, { postura: "sentada", silla: false, cara: k.expresion("ora", "sorpresa", an), pose: "manos al pecho", giro: 0.35 });
  const c = tr(t, f(12).t("herodes") - 0.1, Tfin);
  p.coronaRota(g, 560, 650, 0.9, 1, c, ap(t, f(12).t("herodes") - 0.4, f(12).t("herodes")));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
