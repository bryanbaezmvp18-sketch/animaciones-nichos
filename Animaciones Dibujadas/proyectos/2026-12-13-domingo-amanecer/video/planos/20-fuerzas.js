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
// «…danos fuerzas para enfrentarla.» Zoom: un hombre de frente sobre la cima, con el sol detrás; se pone la mano en el pecho y la luz lo llena.
export const desde = (vv) => vv.frase(9).t("danos");
export const entrada = "zoom";
const T0 = f(9).t("danos"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.05, z1: 1.15 });
  const fz = ap(t, f(9).t("fuerzas") - 0.2, f(9).t("fuerzas") + 0.4);
  SOL(g, 540, 900, 110, 1);
  k.rayosLuz(g, t, 540, 900, Math.PI / 2, 1300, 1500, 0.4 + 0.4 * fz, "255,220,160", 12);
  p.quien(g, t, EL, 540, 1880, 1.25, { cara: k.expresion("neutra", "esperanza", fz), pose: k.poseFrente("abajo", "manos al pecho", fz), luz: fz });
  ROTULO(g, "FUERZAS", 540, 520, 120, fz);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.7, bokeh: 0.4 });
}
