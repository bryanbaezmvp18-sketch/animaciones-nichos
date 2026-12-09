import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../padre.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «…ni lo difícil que haya sido tu camino.» Barrido vertical: sube una cuesta de piedras en el desierto, con su mochila, contra el viento.
export const desde = (vv) => vv.frase(11).t("ni");
export const entrada = "barrido-v";
const T0 = f(11).t("ni"), Tfin = f(12).inicio;
export function dibuja(g, t) {
  p.fondo(g, "desierto-camino", t, T0, Tfin, { z0: 1.06, z1: 1.14 });
  const s = p.el(g, t, mz(440, 600, u(t)), 1800, 1.05, { cara: "cansada", pose: "abajo", paso: t * 4, inclina: 0.12, semilla: 19 });
  k.objeto(g, "mochila", s.hombros[0][0] - 20, s.pecho[1] + 30, 1.0);
  k.particulas(g, t, { tipo: "polvo", n: 30, viento: -1.2, al: 0.6 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
