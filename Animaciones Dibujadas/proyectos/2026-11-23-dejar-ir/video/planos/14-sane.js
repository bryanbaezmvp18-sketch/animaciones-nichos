import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as pu from "../puerta.js";
import * as co from "../corazon.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Deja que Dios sane tu corazón.» Destello: su corazón; una mano de luz lo sostiene y las grietas se vuelven de oro.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "destello";
const T0 = f(9).inicio, Tdios = f(9).t("dios"), Tsan = f(9).t("sane"), Tcor = f(9).t("corazon"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  const z = mz(1.1, 1.22, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tsan, 0.06);
  const oro = mz(0.6, 1, su(tr(t, Tdios, Tcor + 0.2)));
  co.escenaPecho(g, t, { grietas: 1, oro, brillo: 0.6 + 0.4 * oro, mano: su(tr(t, T0, Tdios + 0.3)), z });
  k.rayosLuz(g, t, 540, -150, 0, 800, 1500, 0.7);
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.6 });
}
