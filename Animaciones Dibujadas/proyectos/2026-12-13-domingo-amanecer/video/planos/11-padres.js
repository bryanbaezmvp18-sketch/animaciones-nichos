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
// «…cuida a mis padres y acompaña a quienes amo,» Barrido: dos abuelitos de la mano en el parque con luz cálida; con «acompaña» llegan a su lado la familia.
export const desde = (vv) => vv.frase(5).t("cuida");
export const entrada = "barrido";
const T0 = f(5).t("cuida"), Tfin = f(5).t("esten");
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.04, z1: 1.0 });
  k.luzCalida(g, 540, 1300, 700, 0.6);
  const a = ap(t, f(5).t("acompana") - 0.2, f(5).t("amo") + 0.2);
  p.zoomEn(g, 540, 1800, mz(1.15, 0.9, a), () => {
    k.deLaMano(g, t, { tipo: "abuelo", cara: "sonrie" }, { tipo: "abuela", cara: "feliz" }, 540, 1800, 1.0);
    g.save(); g.globalAlpha *= a;
    p.quien(g, t, ELLA, 120, 1800, 0.95, { cara: "sonrie", pose: "saluda", semilla: 5 });
    p.quien(g, t, EL, 960, 1800, 0.95, { cara: "feliz", pose: "mano al pecho", semilla: 6 });
    g.restore();
  });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
