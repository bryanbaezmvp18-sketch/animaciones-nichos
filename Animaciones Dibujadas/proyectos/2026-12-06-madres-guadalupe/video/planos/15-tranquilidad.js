import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «y tranquilidad cuando el miedo les robe el sueño.» Barrido al cuarto: la sombra del miedo detrás de la madre se
// deshace; ella cierra los ojos en paz y la paloma pasa.
export const desde = (vv) => vv.frase(6).t("tranquilidad") - 0.4;
export const entrada = "barrido";
const T0 = f(6).t("tranquilidad") - 0.4, Tm = f(6).t("miedo"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-dia", t, T0, Tfin, { z0: 1.1, z1: 1.18 });
  const d = su(tr(t, Tm + 0.3, Tfin - 0.3));
  p.sombraMiedo(g, t, 700, 900, 1.3, d, 0.6);
  Q(g, t, M.MADRE, 540, 1860, 1.0, { cara: k.expresion("preocupada", { cierra: 1, sonrisa: 0.4 }, d), pose: "manos al pecho", semilla: 21 });
  k.objeto(g, "paloma", mz(-150, 1200, tr(t, T0 + 0.8, Tfin)), 600, 0.7, { t });
  k.particulas(g, t, { tipo: "luciernagas", n: 20, al: d });
  M.tardeCalida(g, 1);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
