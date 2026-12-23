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
// «Tú conoces mis preocupaciones, mis necesidades» Barrido vertical: un hombre en la mesa de la cocina con la cara en las manos; sobre él salen sus preocupaciones: el reloj, el dinero, la casa.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "barrido-v";
const T0 = f(3).inicio, Tfin = f(3).t("y");
export function dibuja(g, t) {
  p.fondo(g, "cocina-dia", t, T0, Tfin, { z0: 1.05, z1: 1.12, oscuro: 0.35 });
  const s = p.quien(g, t, EL, 540, 1900, 1.15, { postura: "sentada", silla: true, cara: "preocupada", pose: "cara en las manos" });
  g.fillStyle = "#8a5a32"; g.fillRect(-20, 1560, 1120, 40); g.fillStyle = "#5a3a22"; g.fillRect(-20, 1600, 1120, 330);
  k.objeto(g, "taza", 760, 1540, 0.8); k.objeto(g, "billetes", 330, 1545, 0.8);
  p.pensamientos(g, t, s.cabeza[0], s.cabeza[1] - 60, tr(t, f(3).t("preocupaciones") - 0.3, Tfin), ["reloj", "dinero", "casa", "pregunta"], { radio: 340 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
