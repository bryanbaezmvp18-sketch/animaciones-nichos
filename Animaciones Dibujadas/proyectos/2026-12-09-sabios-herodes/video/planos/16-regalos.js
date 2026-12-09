import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../herodes.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…oro, incienso y mirra.» Corte: los tres regalos, uno a uno: el cofre de oro se abre, el incienso echa humo y el frasco de mirra brilla.
export const desde = (vv) => vv.frase(8).t("oro");
const T0 = f(8).t("oro"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#4a3424", "#120a06");
  k.luzCalida(g, 540, 1300, 900, 0.7);
  g.fillStyle = "#5a3a22"; g.fillRect(0, 1450, 1080, 470);
  const a = ap(t, T0, T0 + 0.25), b = ap(t, f(8).t("incienso") - 0.1, f(8).t("incienso") + 0.2), c = ap(t, f(8).t("mirra") - 0.1, f(8).t("mirra") + 0.2);
  p.zoomEn(g, 540, 1400, mz(1.0, 1.08, u(t)), () => {
    p.cofre(g, t, 220, 1480 + (1 - a) * 60, 1.3 * (0.6 + 0.4 * a), su(tr(t, T0 + 0.1, T0 + 0.6)));
    if (b > 0) p.incensario(g, t, 540, 1480 + (1 - b) * 60, 1.3 * (0.6 + 0.4 * b), b);
    if (c > 0) p.frasco(g, t, 860, 1480 + (1 - c) * 60, 1.3 * (0.6 + 0.4 * c), c);
  });
  k.palabraAnimada(g, "ORO", 220, 1700, t, T0, { tam: 56 });
  k.palabraAnimada(g, "INCIENSO", 540, 1700, t, f(8).t("incienso"), { tam: 50 });
  k.palabraAnimada(g, "MIRRA", 860, 1700, t, f(8).t("mirra"), { tam: 56 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
