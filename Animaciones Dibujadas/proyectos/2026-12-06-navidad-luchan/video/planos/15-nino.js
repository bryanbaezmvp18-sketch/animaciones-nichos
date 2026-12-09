import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «Dios mío, que ningún niño se sienta olvidado» Destello al cuarto de día: un niño solo junto a la ventana; una mano de
// luz le deja un regalo y él ríe.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "destello";
const T0 = f(7).inicio, Tol = f(7).t("olvidado"), Tfin = f(7).t("y");
export function dibuja(g, t) {
  p.fondo(g, "cuarto-nina", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = su(tr(t, Tol - 0.6, Tol + 0.2));
  p.nino(g, t, 420, 1880, 1.15, { cara: k.expresion("triste", "ríe", u), pose: k.poseFrente("abajo", "brazos abiertos", u), semilla: 8 });
  m.manoLuz(g, 760, mz(1100, 1500, u), 1.0, 0, su(tr(t, T0, T0 + 0.5)));
  p.regalo(g, 760, mz(1240, 1820, u), 1.3, 0);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
