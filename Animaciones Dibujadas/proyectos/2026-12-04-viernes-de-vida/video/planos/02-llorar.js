import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Y si esta semana te hizo llorar,» Barrido a la oficina de noche: él, solo frente a la computadora, llora.
export const desde = (vv) => vv.frase(1).t("y");
export const entrada = "barrido";
const T0 = f(1).t("y"), Tll = f(1).t("llorar"), Tfin = f(1).t("escucha");
export function dibuja(g, t) {
  p.fondo(g, "oficina-noche", t, T0, Tfin, { z0: 1.05, z1: 1.14, oscuro: 0.25 });
  p.el(g, t, 540, 1900, 1.15, { postura: "sentada", silla: false, cara: k.expresion("cansada", "llora", su(tr(t, T0, Tll + 0.2))), pose: "seca lágrima", semilla: 2 });
  p.escritorio(g, 1600);
  p.laptop(g, t, 540, 1600, 1.0);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
