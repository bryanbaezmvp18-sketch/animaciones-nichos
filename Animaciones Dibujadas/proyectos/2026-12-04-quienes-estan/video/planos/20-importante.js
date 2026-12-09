import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
const burbuja = (g, x, y, r, al, fn) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); fn(); g.restore(); };
// «para reconocer lo importante que es en mi vida.» Destello: abraza fuerte a su papá; suben corazones.
export const desde = (vv) => vv.frase(9).t("para");
export const entrada = "destello";
const T0 = f(9).t("para"), Tim = f(9).t("importante"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.1, z1: 1.04 });
  p.luces(g, t, 600, 1);
  k.abrazoLado(g, t, { ...p.EL }, { ...p.PAPA }, 540, 1860, 1.1, { caraA: "llora", caraB: "feliz", juntos: su(tr(t, T0, T0 + 0.6)), luz: 0.5 });
  p.corazonesSuben(g, t, 540, 1150, tr(t, Tim - 0.3, Tfin + 0.5));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
