import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «escucha esta oración antes de terminar tu día.» Barrido a su cuarto al atardecer: llega cansado, se sienta en la
// cama y junta las manos para orar; el sol se pone por la ventana.
export const desde = (vv) => vv.frase(1).t("escucha");
export const entrada = "barrido";
const T0 = f(1).t("escucha"), Tor = f(1).t("oracion"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.14, oscuro: mz(0, 0.3, tr(t, T0, Tfin)) });
  const u = su(tr(t, Tor - 0.2, Tor + 0.5));
  p.el(g, t, 540, 1860, 1.15, { postura: "sentada", cara: k.expresion("cansada", "ora", u), pose: k.poseFrente("abajo", "orando", u), semilla: 2 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
