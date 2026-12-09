import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../navidad.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…ni coronas, ni grandes riquezas.» Fundido: una corona y monedas de oro caen girando en la oscuridad y se apagan.
export const desde = (vv) => vv.frase(6).t("ni");
export const entrada = "fundido";
const T0 = f(6).t("ni"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a2030", "#08060c");
  const c = tr(t, T0, f(6).t("riquezas") + 0.3);
  p.corona(g, 540, mz(500, 1500, c * c), 1.4, c * 2.5, 1 - su(tr(t, f(6).t("riquezas"), Tfin)));
  const az = k.azar(9); for (let i = 0; i < 10; i++) { const d = az() * 0.5, v = tr(t, f(6).t("grandes") - 0.3 + d, Tfin); if (v <= 0) continue; k.objeto(g, "monedas", 200 + az() * 680, -100 + v * v * 1800, 0.9, { rot: v * 6 + i, al: 1 - v * 0.8 }); }
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
