import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «No todas las puertas cerradas son un castigo.» Barrido a un pasillo largo de puertas; se van cerrando una tras otra.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido";
const T0 = f(5).inicio, Tcas = f(5).t("castigo");
const CIERRES = Array.from({ length: 10 }, (_, i) => T0 + 0.2 + i * 0.2);
export const cierres = CIERRES;
export function dibuja(g, t) {
  p.pasilloDePuertas(g, t, CIERRES, su(tr(t, T0, Tcas + 0.6)) * 0.8);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
