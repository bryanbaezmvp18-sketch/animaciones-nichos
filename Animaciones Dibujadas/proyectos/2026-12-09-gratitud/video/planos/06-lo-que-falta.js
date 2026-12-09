import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Perdóname por las veces que me he preocupado tanto por lo que me falta,» Fundido: de noche, en la sala, mira su celular preocupada; nubes con dinero, una casa y el reloj le dan vueltas.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "fundido";
const T0 = f(3).inicio, Tfin = f(3).t("olvidado") - 0.25;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.04, z1: 1.12, oscuro: 0.4 });
  p.noche(g, 0.25);
  const s = p.mami(g, t, 540, 1800, 1.15, { postura: "sentada", silla: false, cara: "preocupada", pose: "cara en las manos", semilla: 6 });
  p.pensamientos(g, t, s.cabeza[0], s.cabeza[1] - 60, tr(t, f(3).t("preocupado") - 0.3, f(3).t("falta")), ["dinero", "casa", "reloj", "dinero"], { oscuro: 1, radio: 330 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
