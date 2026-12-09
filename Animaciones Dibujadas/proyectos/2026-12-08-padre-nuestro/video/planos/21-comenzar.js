import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../padre.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «…comenzar de nuevo y seguir luchando por tus sueños.» Fundido: al amanecer camina decidido por el camino, con su mochila; delante brilla una estrella, su sueño.
export const desde = (vv) => vv.frase(12).t("comenzar");
export const entrada = "fundido";
const T0 = f(12).t("comenzar"), Tfin = f(13).inicio;
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.06, z1: 1.14 });
  const s = p.el(g, t, mz(420, 560, u(t)), 1840, 1.0, { cara: "feliz", pose: "abajo", paso: t * 5, semilla: 21 });
  k.objeto(g, "mochila", s.hombros[0][0] - 20, s.pecho[1] + 30, 0.95);
  const e = su(tr(t, f(12).t("suenos") - 0.4, f(12).t("suenos") + 0.2));
  k.objeto(g, "estrella-navidad", 760, 760, 1.4 * e, { al: e });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
