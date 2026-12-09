import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
const burbuja = (g, x, y, r, al, fn) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); fn(); g.restore(); };
// «Porque al final, los regalos más valiosos» Barrido: regalos brillantes que caen bajo el árbol.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "barrido";
const T0 = f(10).inicio, Tfin = f(10).t("no");
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.35, z0: 1.05, z1: 1.12 });
  p.arbol(g, t, 540, 1600, 0.95, 1);
  const az = k.azar(3);
  for (let i = 0; i < 7; i++) { const c = k.entra(tr(t, T0 + i * 0.25, T0 + i * 0.25 + 0.3)); if (c > 0) p.regalo(g, 160 + az() * 760, mz(1300, 1700 + az() * 160, c), 1.2 + az() * 0.9, (az() - 0.5) * 0.4); }
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
