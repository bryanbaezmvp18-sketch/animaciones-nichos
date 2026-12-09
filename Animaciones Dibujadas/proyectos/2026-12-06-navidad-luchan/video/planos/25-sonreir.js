import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «regálale fuerzas para volver a sonreír.» Destello a la montaña al amanecer: ella abre los brazos y sonríe; sale el
// sol.
export const desde = (vv) => vv.frase(11).t("regalale");
export const entrada = "destello";
const T0 = f(11).t("regalale"), Tfin = f(12).inicio;
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.12, z1: 1.04 });
  const u = su(tr(t, T0, T0 + 1.2));
  k.brillo(g, 540, 1000, 1000, "255,220,150", 0.7 * u);
  k.rayosLuz(g, t, 540, 900, 0, 900, 1400, 0.4 * u);
  ella(g, t, 540, 1900, 1.15, { cara: k.expresion("triste", "feliz", u), pose: k.poseFrente("abajo", "brazos abiertos", u), luz: u * 0.5 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
