import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../navidad.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…y que su nombre sería Jesús.» Zoom: el nombre JESÚS se escribe con letras de luz sobre María, que sonríe con las manos en el vientre.
export const desde = (vv) => vv.frase(2).t("y");
export const entrada = "zoom";
const T0 = f(2).t("y"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#4a3a5a", "#120c18");
  k.brillo(g, 540, 800, 900, "255,226,170", 0.5);
  p.fig(g, t, p.MARIA, 540, 1280 + k.altoCabeza("maria") * 1.7 - 200, 1.7, { cara: "sonrie", pose: "manos al pecho" });
  k.palabraAnimada(g, "JESÚS", 540, 760, t, f(2).t("jesus") - 0.05, { tam: 180 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
