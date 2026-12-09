import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «ayúdame a reconocer cada bendición.» Destello: alrededor de él, que sonríe con las manos juntas, se encienden
// tarjetas de luz con sus bendiciones.
export const desde = (vv) => vv.frase(6).t("ayudame");
export const entrada = "destello";
const T0 = f(6).t("ayudame"), Tfin = f(7).inicio;
const BEND = [["Mi familia", 290, 760], ["Mi salud", 800, 860], ["Un techo", 260, 1060], ["Mi trabajo", 820, 1180], ["La vida", 540, 640]];
export function dibuja(g, t) {
  p.fondo(g, "campo-flores", t, T0, Tfin, { z0: 1.1, z1: 1.16 });
  p.el(g, t, 540, 1880, 1.15, { cara: "sonrie", pose: "orando", luz: 0.7, semilla: 2 });
  BEND.forEach(([b, x, y], i) => p.motivo(g, b, x, y + Math.sin(t * 2 + i) * 8, su(tr(t, T0 + 0.2 + i * 0.3, T0 + 0.5 + i * 0.3)), 50));
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
