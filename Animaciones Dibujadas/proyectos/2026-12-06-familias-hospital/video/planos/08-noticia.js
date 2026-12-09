import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «y por quienes esperan una buena noticia.» Barrido a la sala de espera: los papás, sentados, miran hacia la puerta;
// entra la doctora.
export const desde = (vv) => vv.frase(3).t("y");
export const entrada = "barrido";
const T0 = f(3).t("y"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  p.fondo(g, "hospital-pasillo", t, T0, Tfin, { z0: 1.05, z1: 1.1 });
  Q(g, t, M.MADRE, 200, 1880, 0.95, { postura: "sentada", cara: "preocupada", pose: "manos al pecho", giro: 0.4, semilla: 21 });
  Q(g, t, M.PADRE, 430, 1880, 1.0, { postura: "sentada", cara: "preocupada", pose: "abajo", giro: 0.4, semilla: 4 });
  const c = k.camina(t, T0 + 0.3, Tfin - 0.3, 1150, 800);
  Q(g, t, { tipo: "doctora" }, c.x, 1880, 1.05, { cara: "neutra", pose: "sostiene", paso: c.paso, giro: c.giro, semilla: 50 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
