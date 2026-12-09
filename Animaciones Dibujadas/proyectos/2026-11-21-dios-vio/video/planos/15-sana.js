import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «…y permite que Dios sane tus heridas.» Destello en «permite»: dentro de su pecho, las grietas del corazón se
// llenan de oro; en «sane», golpe de zoom; brilla.
export const desde = "permite";
export const entrada = "destello";
const T0 = f(8).t("permite"), Tdios = f(8).t("dios"), Tsane = f(8).t("sane"), Ther = f(8).t("heridas"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  const z = mz(1.12, 1.25, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tsane, 0.06);
  const oro = su(tr(t, Tdios - 0.1, Ther + 0.3));
  p.escenaPecho(g, t, { grietas: 1, oro, brillo: 0.5 + 0.5 * oro, mano: 1, z });
  k.rayosLuz(g, t, 540, -150, 0, 800, 1500, 0.6 + 0.3 * oro);
  m.acabado(g, t, { bloom: 0.6 + 0.2 * oro, bokeh: 0.6 });
}
