import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Dios mío, tú conoces el miedo que se siente al ver sufrir a alguien que amamos.» Destello al cuarto: entra la luz por
// la ventana; la madre mira a su hijo, que se duele; detrás de ella, la sombra del miedo.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "destello";
const T0 = f(4).inicio, Tm = f(4).t("miedo"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.fondo(g, "cuarto-hospital", t, T0, Tfin, { z0: 1.05, z1: 1.15 });
  k.rayosLuz(g, t, 700, -200, -0.2, 700, 1900, 0.5 * (1 - su(tr(t, T0 + 1, T0 + 2))));
  p.sombraMiedo(g, t, 300, 820, 1.2, 0, 0.55 * su(tr(t, Tm - 0.3, Tm + 0.4)));
  Q(g, t, M.MADRE, 300, 1880, 1.1, { cara: "preocupada", pose: "manos al pecho", giro: 0.4, semilla: 21 });
  k.objeto(g, "suero", 920, 1880, 1.0, { t });
  Q(g, t, M.BATA, 700, 1880, 1.0, { ...M.SILLA_RUEDAS, cara: "cansada", pose: "manos al pecho", semilla: 9 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
