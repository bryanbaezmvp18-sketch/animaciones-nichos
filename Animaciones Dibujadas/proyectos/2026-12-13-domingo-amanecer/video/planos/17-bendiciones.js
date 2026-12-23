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
// «Enséñanos a agradecer las pequeñas bendiciones» Destello: cosas pequeñas se encienden una a una sobre la mesa de la mañana: una taza, una flor, el pan, la biblia.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "destello";
const T0 = f(8).inicio, Tfin = f(8).t("y");
export function dibuja(g, t) {
  p.ventanaManana(g, t, 1);
  g.fillStyle = "#8a5a32"; g.fillRect(-20, 1500, 1120, 50); g.fillStyle = "#5a3a22"; g.fillRect(-20, 1550, 1120, 380);
  const w = tr(t, f(8).t("agradecer") - 0.3, f(8).t("bendiciones") + 0.2);
  [["taza", 220], ["flor", 420], ["pan", 640], ["biblia", 860]].forEach(([o, x], i) => {
    const a = ap(w, i * 0.18, i * 0.18 + 0.3);
    k.brillo(g, x, 1420, 170 * a, "255,220,150", 0.9);
    k.objeto(g, o, x, 1500, 0.95 * (0.85 + 0.15 * a));
  });
  ROTULO(g, "GRACIAS", 540, 700, 120, ap(t, f(8).t("agradecer") - 0.1, f(8).t("agradecer") + 0.2));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
