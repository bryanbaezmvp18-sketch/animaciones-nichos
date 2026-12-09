import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../padre.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «Dame fuerzas cuando me sienta débil,» Destello: agotada, apenas se sostiene; una luz la llena por detrás y se endereza con fuerza.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "destello";
const T0 = f(9).inicio, Tfin = f(9).t("paz");
export function dibuja(g, t) {
  p.oscuro(g, "#3a3048", "#0c0a14");
  const fu = su(tr(t, f(9).t("fuerzas") - 0.1, f(9).t("debil") + 0.2));
  k.brillo(g, 540, 1000, 1000, "255,214,150", 0.7 * fu); k.rayosLuz(g, t, 540, 700, 0, 900, 1400, 0.6 * fu);
  p.ella(g, t, 540, 1820, 1.25, { cara: k.expresion("cansada", "esperanza", fu), pose: k.poseFrente("abajo", "mano al pecho", fu), inclina: 0.18 * (1 - fu), semilla: 14 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
