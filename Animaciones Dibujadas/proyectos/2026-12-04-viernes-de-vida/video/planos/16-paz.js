import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «llena mi corazón de paz.» Destello: su corazón se enciende de luz bajo su mano; una paloma blanca cruza el cielo.
export const desde = (vv) => vv.frase(7).t("llena");
export const entrada = "destello";
const T0 = f(7).t("llena"), Tfin = f(8).inicio + 0.6;
export function dibuja(g, t) {
  p.fondo(g, "campo-flores", t, T0, Tfin, { z0: 1.2, z1: 1.26 });
  const u = su(tr(t, T0, T0 + 0.7));
  p.paloma(g, t, mz(1150, -100, tr(t, T0, Tfin)), 700 + Math.sin(t * 3) * 20, 1.2);
  const s = p.elCara(g, t, 540, 960, 2.0, { cara: "paz", pose: "mano al pecho", luz: u, semilla: 2 });
  k.brillo(g, s.pecho[0] - 40, s.pecho[1] + 40, 480, "255,214,150", 0.6 * u);
  p.corazonLuz(g, s.pecho[0] - 40, s.pecho[1] + 40, 130 * u * (1 + 0.06 * Math.sin(t * 8)), { al: u });
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.5 });
}
