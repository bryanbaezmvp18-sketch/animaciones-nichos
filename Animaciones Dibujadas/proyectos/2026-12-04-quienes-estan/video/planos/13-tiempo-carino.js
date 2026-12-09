import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
const burbuja = (g, x, y, r, al, fn) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); fn(); g.restore(); };
// «dado su tiempo, su cariño» Barrido a la mesa: su mamá le sirve un café y lo escucha; en «cariño» le toma la mano.
export const desde = (vv) => vv.frase(6).t("dado");
export const entrada = "barrido";
const T0 = f(6).t("dado"), Tca = f(6).t("carino"), Tfin = f(6).t("y");
export function dibuja(g, t) {
  p.fondo(g, "cocina-dia", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = su(tr(t, Tca - 0.2, Tca + 0.4));
  Q(g, t, p.MAMI, 320, 1800, 1.0, { postura: "sentada", silla: false, cara: k.expresion("sonrie", "feliz", u), pose: k.poseFrente("manos al pecho", "mano extendida", u), giro: 0.45, semilla: 5 });
  p.el(g, t, 760, 1810, 1.0, { postura: "sentada", silla: false, cara: "sonrie", habla: 0.5 * (1 - u), pose: k.poseFrente("manos al pecho", "mano extendida", u), giro: -0.45, semilla: 2 });
  p.mesa(g, 1600);
  p.taza(g, t, 420, 1590, 0.9); p.taza(g, t, 660, 1590, 0.9);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
