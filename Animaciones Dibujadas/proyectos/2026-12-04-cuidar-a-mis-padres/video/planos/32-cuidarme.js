import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «los suyos a cuidarme.» Zoom al recuerdo: sus padres, jóvenes, mecen al bebé que fue él.
export const desde = (vv) => vv.frase(12).t("los");
export const entrada = "zoom";
const T0 = f(12).t("los"), Tfin = f(13).inicio;
export function dibuja(g, t) {
  p.fondo(g, "cuarto-nina", t, T0, Tfin, { z0: 1.08, z1: 1.14, tinte: "255,190,120", tinteAl: 0.2 });
  Q(g, t, p.PAPAJ, 760, 1850, 1.05, { cara: "sonrie", pose: "manos al pecho", giro: -0.4, semilla: 4 });
  const s = Q(g, t, p.MAMAJ, 420, 1860, 1.08, { cara: "sonrie", pose: "carga", giro: 0.25, semilla: 3 });
  const [mx, my] = p.medio(s);
  k.bebe(g, t, mx, my - 20 + Math.sin(t * 2.2) * 8, 1.08, { cara: "paz" });
  p.recuerdo(g, 1);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
