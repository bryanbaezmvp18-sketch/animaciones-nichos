import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «hoy quiero pedirte por todas esas madres» Barrido a la iglesia: cinco madres distintas oran juntas con sus velas.
export const desde = (vv) => vv.frase(2).t("hoy");
export const entrada = "barrido";
const T0 = f(2).t("hoy"), Tfin = f(2).t("lloran") - 0.2;
export function dibuja(g, t) {
  p.fondo(g, "iglesia-interior", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  k.rayosLuz(g, t, 540, -200, 0, 800, 1900, 0.5);
  M.MADRES.forEach((P, i) => {
    const x = 140 + i * 200, d = su(tr(t, T0 + i * 0.15, T0 + i * 0.15 + 0.5));
    g.save(); g.globalAlpha *= d; Q(g, t, P, x, 1880 - (i % 2) * 40, 0.78, { cara: "ora", pose: "orando", giro: (540 - x) / 1400, luz: 0.5, semilla: 40 + i }); g.restore();
  });
  k.objeto(g, "velas", 540, 1900, 0.7, { t });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
