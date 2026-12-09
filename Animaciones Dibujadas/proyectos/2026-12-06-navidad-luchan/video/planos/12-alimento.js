import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «para llevar alimento a su mesa.» Barrido a la cocina: él llega y sirve la comida; su familia aplaude.
export const desde = (vv) => vv.frase(5).t("para");
export const entrada = "barrido";
const T0 = f(5).t("para"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.fondo(g, "cocina-dia", t, T0, Tfin, { z0: 1.05, z1: 1.1 });
  ella(g, t, 230, 1820, 0.9, { postura: "sentada", silla: false, cara: "feliz", pose: "manos al pecho", giro: 0.4 });
  Q(g, t, p.HIJA, 850, 1820, 0.75, { postura: "sentada", silla: false, cara: "ríe", pose: "brazos abiertos", giro: -0.4, semilla: 19 });
  p.el(g, t, 540, 1880, 1.0, { cara: "sonrie", pose: "sostiene", semilla: 2 });
  p.mesa(g, 1600); p.platos(g, t, 1610);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
