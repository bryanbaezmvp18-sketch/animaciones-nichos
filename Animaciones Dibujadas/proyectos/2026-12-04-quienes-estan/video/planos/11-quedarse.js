import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
const burbuja = (g, x, y, r, al, fn) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); fn(); g.restore(); };
// «pero también sabes quiénes decidieron quedarse.» Destello: la niebla se ilumina; a su lado llegan su esposa, su hija
// y su amigo, y se quedan con él.
export const desde = (vv) => vv.frase(5).t("pero");
export const entrada = "destello";
const T0 = f(5).t("pero"), Tqu = f(5).t("quedarse"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.fondo(g, "camino-niebla", t, T0, Tfin, { z0: 1.1, z1: 1.05 });
  const u = su(tr(t, T0, Tqu));
  k.brillo(g, 540, 1100, 700, "255,226,170", 0.5 * u);
  Q(g, t, p.ESPOSA, mz(-100, 250, u), 1870, 0.95, { cara: "sonrie", pose: "mano extendida", giro: 0.5, semilla: 17 });
  Q(g, t, p.AMIGO, mz(1180, 830, u), 1870, 0.95, { cara: "sonrie", pose: "mano extendida", giro: -0.5, semilla: 25 });
  p.el(g, t, 540, 1900, 1.1, { cara: k.expresion("triste", "feliz", u), pose: "manos al pecho", luz: u, semilla: 2 });
  Q(g, t, p.HIJA, 660, 1910, 0.8, { cara: "ríe", pose: "brazos abiertos", semilla: 19, al: u });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5, velo: 0.9 });
}
