import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «por los abrazos que dejé para después» Barrido a la puerta de la casa: su mamá le abre los brazos; él mira el reloj y
// se va con prisa. Los brazos de ella bajan despacio.
export const desde = (vv) => vv.frase(5).t("abrazos") - 0.16;
export const entrada = "barrido";
const T0 = f(5).t("abrazos") - 0.16, Tde = f(5).t("deje"), Tfin = f(5).t("y");
export function dibuja(g, t) {
  p.fondo(g, "casa-humilde", t, T0, Tfin, { z0: 1.05, z1: 1.1 });
  const u = su(tr(t, Tde, Tfin));
  Q(g, t, p.MAMI, 330, 1850, 1.05, { cara: k.expresion("feliz", "triste", u), pose: k.poseFrente("brazos abiertos", "abajo", u), giro: 0.3, semilla: 5 });
  p.el(g, t, mz(700, 1000, u), 1860, 1.05, { cara: "preocupada", pose: u < 0.1 ? "en la cintura" : "abajo", giro: 0.4, paso: u > 0.02 ? (t - Tde) * 7 : null, semilla: 2 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
