import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «lejos de las personas que aman.» Barrido a su celular: videollamada con su mamá; sonríen los dos y suben corazones.
export const desde = (vv) => vv.frase(6).t("lejos");
export const entrada = "barrido";
const T0 = f(6).t("lejos"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parada-autobus", t, T0, Tfin, { z0: 1.12, z1: 1.16 });
  const s = Q(g, t, p.JOVEN, 360, 1880, 1.15, { cara: "sonrie", pose: "sostiene", giro: 0.5, semilla: 45 });
  p.celularGrande(g, t, 760, 1150, 0.3, "llamada", 0, "Mamá");
  p.corazonesSuben(g, t, 760, 900, tr(t, T0 + 0.3, Tfin + 0.5));
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
