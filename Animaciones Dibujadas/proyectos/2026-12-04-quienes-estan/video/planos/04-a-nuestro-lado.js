import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
const burbuja = (g, x, y, r, al, fn) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); fn(); g.restore(); };
// «que olvidamos agradecer por quienes siguen a nuestro lado.» Barrido a la mesa: él mira el celular mientras su familia
// le habla; en «lado» lo baja y les sonríe.
export const desde = (vv) => vv.frase(2).t("que");
export const entrada = "barrido";
const T0 = f(2).t("que"), Tla = f(2).t("lado"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.fondo(g, "comedor-noche", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  p.luces(g, t, 560, 1);
  const u = su(tr(t, Tla - 0.5, Tla + 0.2));
  Q(g, t, p.ESPOSA, 230, 1800, 0.95, { postura: "sentada", silla: false, cara: k.expresion("triste", "feliz", u), habla: 0.6 * (1 - u), pose: "manos al pecho", giro: 0.4, semilla: 17 });
  Q(g, t, p.HIJA, 850, 1800, 0.8, { postura: "sentada", silla: false, cara: k.expresion("triste", "ríe", u), pose: "abajo", giro: -0.4, semilla: 19 });
  const s = p.el(g, t, 540, 1820, 1.0, { postura: "sentada", silla: false, cara: k.expresion("neutra", "sonrie", u), pose: k.poseFrente("sostiene", "brazos abiertos", u), semilla: 2 });
  if (u < 0.9) { const [mx, my] = p.medio(s); p.celularGrande(g, t, mx, my - 40, 0.16 * (1 - u), "escribe", 0.3); }
  p.mesa(g, 1600); p.platos(g, t, 1610);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
