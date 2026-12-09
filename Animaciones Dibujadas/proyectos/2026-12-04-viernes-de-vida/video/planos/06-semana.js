import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Tú sabes que esta semana no fue fácil.» Barrido: las hojas de la semana, una tras otra, mojadas por la lluvia y sin
// color; él las mira cansado.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "barrido";
const T0 = f(3).inicio, Tfa = f(3).t("facil"), Tfin = f(4).inicio;
const DIAS = ["LUNES", "MARTES", "MIÉRCOLES", "JUEVES"];
export function dibuja(g, t) {
  p.fondo(g, "calle-noche-lluvia", t, T0, Tfin, { oscuro: 0.3, z0: 1.05, z1: 1.1 });
  DIAS.forEach((d, i) => { const a = k.entra(tr(t, T0 + i * 0.3, T0 + i * 0.3 + 0.4)); p.calendario(g, t, 200 + (i % 2) * 680, 850 + Math.floor(i / 2) * 520, 0.8, { mes: d, dia: String(i + 1), al: a }); });
  p.el(g, t, 540, 1880, 1.0, { cara: "triste", pose: "se abraza", semilla: 2 });
  p.lluvia(g, t, 1);
  p.gris(g, 0.6 * su(tr(t, Tfa - 0.3, Tfa + 0.4)));
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.6 });
}
