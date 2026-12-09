import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
// «solo sueñan con volver a sentarse a la mesa con su familia,» Barrido al comedor de Navidad: él, solo a la mesa, mira
// las sillas vacías; en «familia» aparecen, como un sueño, todos sentados.
export const desde = (vv) => vv.frase(1).t("solo");
export const entrada = "barrido";
const T0 = f(1).t("solo"), Tfa = f(1).t("familia"), Tfin = f(1).t("sin");
export function dibuja(g, t) {
  p.fondo(g, "comedor-noche", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  p.luces(g, t, 560, 1);
  const u = su(tr(t, Tfa - 0.6, Tfa + 0.3));
  [170, 360, 720, 910].forEach((x, i) => { p.silla(g, x, 1700, 0.9, 1 - u); });
  g.save(); g.globalAlpha = u; [[p.PAPA, 170], [p.MAMI, 360], [p.ESPOSA, 720], [p.HIJA, 910]].forEach(([P, x], i) => Q(g, t, P, x, 1780, P === p.HIJA ? 0.75 : 0.85, { postura: "sentada", silla: false, cara: "feliz", pose: "manos al pecho", giro: (540 - x) / 1000, semilla: 40 + i })); g.restore();
  p.el(g, t, 540, 1800, 0.95, { postura: "sentada", silla: false, cara: k.expresion("triste", "sonrie", u), pose: "abajo", semilla: 2 });
  p.mesa(g, 1600); p.platos(g, t, 1610);
  m.vela(g, t, 540, 1600, 0.9, 0.7, 1);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
