import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
const SOL = (g, x, y, r, al = 1) => { k.brillo(g, x, y, r * 4, "255,214,150", 0.8 * al); const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(255,250,225,${al})`); gr.addColorStop(1, `rgba(255,190,90,${0.9 * al})`); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };
const ROTULO = (g, txt, x, y, tam, al, col = "#fff4dc") => { if (al <= 0) return; g.save(); g.globalAlpha *= al; g.font = `900 ${tam}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "rgba(255,190,90,0.9)"; g.shadowBlur = 40; g.fillStyle = col; const e = 0.85 + 0.15 * al; g.translate(x, y); g.scale(e, e); g.fillText(txt, 0, 0); g.restore(); };
const ELLA = { tipo: "mujer", pelo: "largo", ropa: { chaqueta: "#d07a5a", chaqueta2: "#9a5038", claro: "#f2a888", pelo: "#2a1a12" } };
const EL = { tipo: "hombre", ropa: { chaqueta: "#4a6a8a", chaqueta2: "#30485e", claro: "#7a9ab8" } };
// «Que este domingo llegue lleno de paz, salud y bendiciones» Destello: una paloma blanca vuela en el cielo de la mañana; aparecen PAZ, SALUD y BENDICIONES una debajo de otra.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "destello";
const T0 = f(11).inicio, Tfin = f(11).t("para");
export function dibuja(g, t) {
  p.fondo(g, "cielo-nubes", t, T0, Tfin, { z0: 1.0, z1: 1.3 });
  SOL(g, 820, 420, 90, 0.9);
  const v0 = tr(t, T0, Tfin);
  k.brillo(g, mz(120, 820, v0), 1500 - 500 * v0, 260, "255,250,230", 0.6);
  k.objeto(g, "paloma", mz(120, 820, v0), 1500 - 500 * v0 + Math.sin(t * 6) * 25, mz(1.4, 2.2, v0));
  ROTULO(g, "PAZ", 540, 640, 130, ap(t, f(11).t("paz") - 0.1, f(11).t("paz") + 0.2), "#c0621e");
  ROTULO(g, "SALUD", 540, 800, 120, ap(t, f(11).t("salud") - 0.1, f(11).t("salud") + 0.2), "#c0621e");
  ROTULO(g, "BENDICIONES", 540, 950, 100, ap(t, f(11).t("bendiciones") - 0.1, f(11).t("bendiciones") + 0.25), "#c0621e");
  p.velo(g);
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.4 });
}
