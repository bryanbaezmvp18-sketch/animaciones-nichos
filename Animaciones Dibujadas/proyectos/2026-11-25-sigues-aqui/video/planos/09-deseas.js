import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as mi from "../miedo.js";
import * as pu from "../puerta.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
// «Quizás hoy no tengas todo lo que deseas,» Barrido: con las manos vacías; lo que desea (casa, auto, dinero, viaje)
// flota en burbujas que se alejan.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido";
const T0 = f(5).inicio, Tfin = f(5).t("pero");
export function dibuja(g, t) {
  p.oscuro(g, "#24202e", "#08060c");
  const s = p.ella(g, t, 540, 1240, 1.5, { cara: k.expresion("preocupada", "cansada", su(tr(t, T0, Tfin))), pose: "sostiene", semilla: 10 });
  p.deseos(g, t, s.cabeza[0], s.cabeza[1] - 20, tr(t, T0, Tfin + 0.6), ["casa", "auto", "dinero", "maleta"]);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
