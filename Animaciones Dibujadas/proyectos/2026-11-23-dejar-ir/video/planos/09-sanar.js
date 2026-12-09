import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as pu from "../puerta.js";
import * as co from "../corazon.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «…sino para darte la oportunidad de sanar.» Destello en «sino»: su corazón agrietado; en «sanar» las grietas
// empiezan a llenarse de oro.
export const desde = "sino";
export const entrada = "destello";
const T0 = f(5).t("sino"), Topo = f(5).t("oportunidad"), Tsan = f(5).t("sanar"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  const z = mz(1.0, 1.12, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tsan, 0.05);
  const oro = 0.6 * su(tr(t, Tsan - 0.3, Tfin));
  co.escenaPecho(g, t, { grietas: 1, oro, brillo: 0.5 + 0.4 * oro, z });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.6 });
}
