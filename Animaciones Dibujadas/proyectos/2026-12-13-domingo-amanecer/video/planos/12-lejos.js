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
// «…estén cerca o lejos.» Barrido: la Tierra de noche con lucecitas; dos luces, una cerca y otra lejos, se unen con un hilo de oro.
export const desde = (vv) => vv.frase(5).t("esten");
export const entrada = "barrido";
const T0 = f(5).t("esten"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#1a2040", "#05060d");
  p.titilan(g, t, { n: 70 });
  p.tierraLuces(g, t, 540, 1150, 420, tr(t, T0, Tfin));
  const A = [400, 1000], B = [760, 1330], l = ap(t, f(5).t("lejos") - 0.3, f(5).t("lejos") + 0.3);
  k.brillo(g, A[0], A[1], 90 * ap(t, f(5).t("cerca") - 0.1, f(5).t("cerca") + 0.2), "255,220,150", 1);
  k.brillo(g, B[0], B[1], 90 * ap(t, f(5).t("lejos") - 0.2, f(5).t("lejos") + 0.1), "255,220,150", 1);
  g.save(); g.strokeStyle = "rgba(255,215,140,0.95)"; g.lineWidth = 8; g.shadowColor = "#ffd28a"; g.shadowBlur = 25; g.beginPath(); g.moveTo(A[0], A[1]);
  g.quadraticCurveTo(700, 850, mz(A[0], B[0], l), mz(A[1], B[1], l)); g.stroke(); g.restore();
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.3 });
}
