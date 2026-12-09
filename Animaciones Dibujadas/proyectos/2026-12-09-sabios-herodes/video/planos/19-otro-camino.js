import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../herodes.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Y mientras los sabios volvían por otro camino,» Barrido: un mapa antiguo; la ruta hacia Jerusalén se tacha y una nueva ruta verde se dibuja de regreso a Oriente, con un camellito que la recorre.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "barrido";
const T0 = f(11).inicio, Tfin = f(11).t("el");
export function dibuja(g, t) {
  const d = tr(t, f(11).t("volvian") - 0.2, f(11).t("camino") + 0.4);
  p.zoomEn(g, 540, 1000, mz(1.08, 1.0, u(t)), () => {
    p.mapa(g, t, 1, d);
    const B = [540, 1450], O = [900, 500], r = su(d), q = (1 - r), x = q * q * B[0] + 2 * q * r * 1000 + r * r * O[0], y = q * q * B[1] + 2 * q * r * 1300 + r * r * O[1];
    p.camello(g, t, x, y + 20, 0.3, t * 6, "#8a5a30");
  });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.3 });
}
