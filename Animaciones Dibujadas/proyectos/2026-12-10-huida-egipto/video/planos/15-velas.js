import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…matanza de niños pequeños en Belén y sus alrededores.» Fundido: Belén bajo el cielo rojo; una madre abraza a su hijito y reza junto a la puerta, y una fila de velas se enciende por los niños.
export const desde = (vv) => vv.frase(10).t("matanza");
export const entrada = "fundido";
const T0 = f(10).t("matanza"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  const sk = g.createLinearGradient(0, 0, 0, 1400); sk.addColorStop(0, "#14080e"); sk.addColorStop(1, "#5a1e24"); g.fillStyle = sk; g.fillRect(0, 0, 1080, 1920);
  [[160, 1450, 0.8], [900, 1430, 0.85]].forEach(([x, y, s]) => p.casita(g, x, y, s, 0.2));
  g.fillStyle = "#1a0c10"; g.fillRect(0, 1450, 1080, 470);
  k.luzCalida(g, 540, 1350, 500, 0.5);
  p.fig(g, t, p.MADRE, 540, 1720, 1.0, { cara: "llora", pose: "se abraza", giro: 0.1 });
  p.fig(g, t, { tipo: "nino" }, 560, 1720, 0.62, { cara: "triste", pose: "abajo", giro: -0.1 });
  p.velas(g, t, 140, 940, 1840, tr(t, f(10).t("ninos") - 0.3, Tfin), 8, 0.9);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
