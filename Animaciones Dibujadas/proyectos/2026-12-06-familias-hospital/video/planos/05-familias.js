import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «por todas esas familias que están pasando por momentos difíciles.» Barrido a la sala de espera: una familia entera
// espera junta; a su alrededor giran las preocupaciones.
export const desde = (vv) => vv.frase(2).t("por");
export const entrada = "barrido";
const T0 = f(2).t("por"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.fondo(g, "hospital-pasillo", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  Q(g, t, { tipo: "abuela-rebozo" }, 180, 1880, 0.95, { postura: "sentada", cara: "triste", pose: "orando", semilla: 33 });
  Q(g, t, M.PADRE, 420, 1880, 1.05, { cara: "preocupada", pose: "en la cintura", semilla: 4 });
  Q(g, t, M.MADRE, 660, 1880, 1.0, { cara: "triste", pose: "manos al pecho", semilla: 21 });
  Q(g, t, M.NINA, 880, 1880, 0.7, { cara: "triste", pose: "abajo", semilla: 12 });
  p.nubesPreocupacion(g, t, 540, 760, su(tr(t, T0 + 0.4, T0 + 1.2)), ["¿Cómo sigue?", "Análisis", "Cuentas", "Miedo"]);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
