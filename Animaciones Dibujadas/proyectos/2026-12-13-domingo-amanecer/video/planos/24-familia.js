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
// «…para ti y toda tu familia.» Zoom: una familia entera de frente delante de la iglesia al sol, sonriendo, con una aureola de luz que los cubre a todos.
export const desde = (vv) => vv.frase(11).t("para");
export const entrada = "zoom";
const T0 = f(11).t("para"), Tfin = f(12).inicio;
export function dibuja(g, t) {
  p.fondo(g, "iglesia-amanecer", t, T0, Tfin, { z0: 1.0, z1: 1.06 });
  k.luzCalida(g, 540, 1300, 900, 0.6);
  const fa = ap(t, f(11).t("toda") - 0.2, f(11).t("familia") + 0.3);
  [["abuelo", 140, 0.85, "sonrie"], ["mujer", 340, 1.0, "feliz"], ["nino", 540, 0.72, "ríe"], ["hombre", 740, 1.0, "sonrie"], ["abuela", 940, 0.85, "feliz"]].forEach(([tipo, x, e, cara], i) => {
    const a = i === 1 ? 1 : ap(fa, (i % 4) * 0.12, (i % 4) * 0.12 + 0.35); if (a <= 0.01) return;
    g.save(); g.globalAlpha *= a; k.figura(g, x, 1800, { tipo, t, esc: e, cara, pose: "abajo", semilla: i + 1 }); g.restore();
  });
  k.brillo(g, 540, 1250, 700 * fa, "255,230,170", 0.5);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
