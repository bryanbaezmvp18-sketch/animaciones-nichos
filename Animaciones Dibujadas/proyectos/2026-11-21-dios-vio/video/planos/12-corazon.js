import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Dios conoce tu corazón y sabe la verdad.» Destello en «Dios»: dentro de su pecho, el corazón agrietado, latiendo;
// una mano de luz lo sostiene por detrás; en «verdad» brilla.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "destello";
const T0 = f(7).inicio, Tcor = f(7).t("corazon"), Tver = f(7).t("verdad"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  const z = mz(1.0, 1.12, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tcor, 0.05);
  p.escenaPecho(g, t, { grietas: 1, brillo: 0.5 + 0.5 * k.pulso(t, Tver + 0.1, 0.35), mano: su(tr(t, T0, T0 + 0.8)), z });
  k.rayosLuz(g, t, 540, -150, 0, 800, 1500, 0.5 * su(tr(t, T0, T0 + 0.8)));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.6 });
}
