import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
const burbuja = (g, x, y, r, al, fn) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); fn(); g.restore(); };
// «por quienes estuvieron conmigo cuando atravesé momentos difíciles.» Barrido a la calle con lluvia: él, sentado y
// triste; su amigo lo cubre con un paraguas y su esposa le pone la mano en el hombro.
export const desde = (vv) => vv.frase(4).t("quienes") - 0.18;
export const entrada = "barrido";
const T0 = f(4).t("quienes") - 0.18, Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.fondo(g, "calle-noche-lluvia", t, T0, Tfin, { oscuro: 0.25, z0: 1.05, z1: 1.1 });
  p.lluvia(g, t, 1);
  const u = su(tr(t, T0, T0 + 0.9));
  Q(g, t, p.ESPOSA, 230, 1860, 0.95, { cara: "preocupada", pose: "mano extendida", giro: 0.5, semilla: 17 });
  p.el(g, t, 520, 1870, 1.0, { postura: "sentada", silla: false, cara: k.expresion("llora", "esperanza", u), pose: "se abraza", semilla: 2 });
  const s = Q(g, t, p.AMIGO, 820, 1860, 0.95, { cara: "sonrie", pose: "sostiene", giro: -0.5, semilla: 25 });
  p.paraguas(g, mz(980, s.manoIzq[0], u), s.manoIzq[1], 1.1, u);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.6 });
}
