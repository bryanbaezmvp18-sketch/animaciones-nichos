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
// «Porque mientras Dios nos regale un nuevo amanecer,» Fundido: un campo de trigo de noche; el cielo se aclara y nace el sol sobre el horizonte.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "fundido";
const T0 = f(10).inicio, Tfin = f(10).t("siempre");
export function dibuja(g, t) {
  p.fondo(g, "campo-trigo", t, T0, Tfin, { z0: 1.12, z1: 1.02 });
  const s = ap(t, T0, f(10).t("amanecer") + 0.3);
  g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = `rgba(60,70,140,${0.7 * (1 - s)})`; g.fillRect(0, 0, 1080, 1920); g.restore();
  SOL(g, 540, mz(1200, 880, s), 100, s);
  k.rayosLuz(g, t, 540, mz(1200, 880, s), Math.PI / 2, 1400, 1600, 0.6 * s);
  p.particulas ? null : null;
  k.particulas(g, t, { tipo: "polvo", n: 30, al: 0.5 * s, color: "255,220,160" });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.7, bokeh: 0.5 });
}
