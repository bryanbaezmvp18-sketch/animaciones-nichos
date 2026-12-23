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
// «…siempre tendremos una oportunidad para volver a comenzar.» Barrido: una puerta se abre y deja entrar la luz; una mujer de frente da el paso; con «comenzar» aparece la palabra.
export const desde = (vv) => vv.frase(10).t("siempre");
export const entrada = "barrido";
const T0 = f(10).t("siempre"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#3a2a20", "#120a06");
  const ab = ap(t, f(10).t("oportunidad") - 0.4, f(10).t("oportunidad") + 0.3);
  g.save(); g.fillStyle = "#fff1cf"; g.shadowColor = "#ffd890"; g.shadowBlur = 120 * ab; g.fillRect(540 - 230, 520, 460, 1300); g.restore();
  k.rayosLuz(g, t, 540, 520, Math.PI / 2, 460 + 500 * ab, 1500, 0.7 * ab);
  g.fillStyle = "#6a3e22"; g.save(); g.translate(310, 520); g.scale(1 - 0.85 * ab, 1); g.fillRect(0, 0, 460, 1300); g.restore();
  const e = ap(t, f(10).t("volver") - 0.3, f(10).t("comenzar") + 0.2);
  p.quien(g, t, ELLA, 540, mz(1880, 1820, e), mz(1.15, 1.0, e), { cara: "esperanza", pose: k.poseFrente("abajo", "brazos abiertos", e), luz: ab * 0.8 });
  ROTULO(g, "COMENZAR", 540, 420, 120, ap(t, f(10).t("comenzar") - 0.1, f(10).t("comenzar") + 0.2));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.7, bokeh: 0.4 });
}
