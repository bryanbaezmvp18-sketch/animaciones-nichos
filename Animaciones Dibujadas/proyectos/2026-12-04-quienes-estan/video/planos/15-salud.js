import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
const burbuja = (g, x, y, r, al, fn) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); fn(); g.restore(); };
// «Cuida su salud, protege» Barrido al hospital: el médico le da buenas noticias a su papá, que sonríe.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido";
const T0 = f(7).inicio, Tfin = f(7).t("caminos");
export function dibuja(g, t) {
  p.fondo(g, "hospital-pasillo", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = su(tr(t, T0 + 0.2, Tfin));
  k.figura(g, 300, 1840, { tipo: "medico", cara: "sonrie", pose: "mano extendida", giro: 0.45, t, esc: 1.0, semilla: 10 });
  Q(g, t, p.PAPA, 760, 1850, 1.0, { cara: k.expresion("preocupada", "feliz", u), pose: "con bastón", baston: true, giro: -0.4, semilla: 4 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
