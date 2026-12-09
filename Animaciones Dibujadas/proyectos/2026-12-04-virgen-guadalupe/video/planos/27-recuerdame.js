import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «recuérdame que todavía existen» Destello: el color vuelve; brotan rosas a su alrededor y él levanta la vista.
export const desde = (vv) => vv.frase(10).t("recuerdame");
export const entrada = "destello";
const T0 = f(10).t("recuerdame"), Tfin = f(10).t("motivos");
export function dibuja(g, t) {
  p.fondo(g, "campo-flores", t, T0, Tfin, { z0: 1.1, z1: 1.16 });
  const u = su(tr(t, T0, Tfin));
  p.el(g, t, 540, 1860, 1.15, { postura: "sentada", silla: false, cara: k.expresion("triste", "esperanza", u), pose: k.poseFrente("abajo", "manos al pecho", u), luz: u, semilla: 2 });
  const az = k.azar(13);
  for (let i = 0; i < 12; i++) { const d = az() * 1.0; p.rosa(g, 80 + i * 85, 1700 + az() * 200, 1.4, k.entra(tr(t, T0 + d, T0 + d + 0.4)), az()); }
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
