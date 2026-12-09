import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../noche.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «Gracias por cuidar de mí y de mi familia.» Barrido: en el cielo de noche, dos manos de luz sostienen su casita (como al principio recibieron sus preocupaciones); corazones suben de la casa.
export const desde = (vv) => vv.frase(12).t("gracias");
export const entrada = "barrido";
const T0 = f(12).t("gracias"), Tfin = f(13).inicio;
export function dibuja(g, t) {
  p.fondo(g, "cielo-estrellado", t, T0, Tfin, { z0: 1.0, z1: 1.08 });
  p.noche(g, 0.2);
  const z = mz(1.0, 1.1, u(t));
  p.zoomEn(g, 540, 1200, z, () => {
    p.manosAbajo(g, 540, 1450, 1.5, su(tr(t, T0, T0 + 0.5)));
    p.casita(g, 540, 1300, 1.3, 1);
  });
  p.corazonesSuben(g, t, 540, 950, tr(t, f(12).t("familia") - 0.4, Tfin + 0.6));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
