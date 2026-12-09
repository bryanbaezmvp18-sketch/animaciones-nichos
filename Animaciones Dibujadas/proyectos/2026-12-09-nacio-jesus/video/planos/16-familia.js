import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../navidad.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…y una familia llena de esperanza.» Fundido: la Sagrada Familia junta bajo la estrella; luces suaves suben como chispas de esperanza.
export const desde = (vv) => vv.frase(7).t("y");
export const entrada = "fundido";
const T0 = f(7).t("y"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.cieloNoche(g, t);
  p.estrellaBelen(g, t, 540, 420, 55, 1);
  k.haz(g, 540, 460, 1500, "255,236,180", 0.4, 200);
  p.fig(g, t, p.JOSE, 350, 1800, 1.0, { cara: "sonrie", pose: "manos al pecho", giro: 0.3 });
  p.fig(g, t, p.MARIA, 680, 1800, 1.05, { cara: "feliz", pose: "sostiene", giro: -0.25, bebe: { cara: "sonrie" } });
  p.corazonesSuben(g, t, 540, 1150, tr(t, f(7).t("esperanza") - 0.6, Tfin + 0.5));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.5 });
}
