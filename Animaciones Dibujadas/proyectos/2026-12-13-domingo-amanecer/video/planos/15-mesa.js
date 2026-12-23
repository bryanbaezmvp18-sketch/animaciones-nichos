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
// «Dios mío, que este domingo no falte el alimento en ninguna mesa,» Barrido vertical: una mesa de comedor vacía; con «alimento» van llegando el pan, las uvas, el plato y la taza.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido-v";
const T0 = f(7).inicio, Tfin = f(7).t("ni");
export function dibuja(g, t) {
  p.fondo(g, "comedor-dia", t, T0, Tfin, { z0: 1.3, z1: 1.0 });
  k.luzCalida(g, 540, 1200, 700, 0.6);
  g.fillStyle = "#a06a3a"; g.beginPath(); g.ellipse(540, 1480, 520, 150, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = "#f6efe2"; g.beginPath(); g.ellipse(540, 1465, 470, 120, 0, 0, Math.PI * 2); g.fill();
  const w = tr(t, f(7).t("alimento") - 0.5, f(7).t("mesa") + 0.1);
  [["pan", 330, 1440, 1.0], ["uvas", 520, 1400, 0.9], ["plato", 720, 1470, 1.0], ["taza", 860, 1430, 0.8], ["canasta", 470, 1510, 0.8]].forEach(([o, x, y, e], i) => {
    const a = ap(w, i * 0.15, i * 0.15 + 0.3); if (a <= 0.01) return;
    k.objeto(g, o, x, y - 80 * (1 - a), e * a);
  });
  ROTULO(g, "DOMINGO", 540, 560, 110, ap(t, f(7).t("domingo") - 0.1, f(7).t("domingo") + 0.2) * (1 - ap(t, f(7).t("alimento") - 0.2, f(7).t("alimento") + 0.2)));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
