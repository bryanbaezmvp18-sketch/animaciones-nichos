import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
const burbuja = (g, x, y, r, al, fn) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); fn(); g.restore(); };
// «Tú sabes cuántas personas se alejaron,» Barrido al camino con niebla: varias personas se van, de espaldas, cada vez
// más pequeñas; él se queda solo mirándolas.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido";
const T0 = f(5).inicio, Tfin = f(5).t("pero");
const VAN = [[{ tipo: "joven-chica" }, 380], [{ tipo: "hombre" }, 560], [{ tipo: "mujer" }, 740]];
export function dibuja(g, t) {
  p.fondo(g, "camino-niebla", t, T0, Tfin, { z0: 1.05, z1: 1.1 });
  const u = su(tr(t, T0, Tfin));
  VAN.forEach(([P, x], i) => { g.save(); g.globalAlpha = 1 - 0.7 * u; Q(g, t, P, mz(x, 540 + (x - 540) * 0.3, u), mz(1750, 1350, u), mz(0.7, 0.32, u), { cara: "neutra", giro: 1, paso: (t - T0) * 5 + i, semilla: 50 + i }); g.restore(); });
  p.el(g, t, 540, 1900, 1.2, { cara: "triste", pose: "abajo", semilla: 2 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5, velo: 0.9 });
}
