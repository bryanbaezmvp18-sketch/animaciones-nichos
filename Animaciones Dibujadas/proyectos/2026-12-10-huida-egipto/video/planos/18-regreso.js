import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «La familia pudo regresar,» Barrido: el mapa otra vez; desde Egipto se dibuja la ruta de vuelta, en verde, hasta Nazaret.
export const desde = (vv) => vv.frase(13).inicio;
export const entrada = "barrido";
const T0 = f(13).inicio, Tfin = f(13).t("estableciendose");
export function dibuja(g, t) {
  const E = [330, 1480], N = [780, 300];
  p.mapaViaje(g, t, [["Belén", 700, 700], ["Egipto", E[0], E[1] + 60], ["Nazaret", N[0], N[1]]], [E, [520, 1150], [860, 800], N], tr(t, T0, Tfin - 0.1), { color: "#2a8a3a", icono: (g, x, y) => k.objeto(g, "burro", x, y + 40, 0.5) });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.3 });
}
