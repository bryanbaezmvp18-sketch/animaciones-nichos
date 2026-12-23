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
// «Padre celestial, gracias por regalarme un nuevo amanecer» Fundido: montañas y nubes; el sol nace enorme entre ellas y con «amanecer» se abre en rayos.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "fundido";
const T0 = f(2).inicio, Tfin = f(2).t("y");
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.12, z1: 1.0 });
  const s = ap(t, T0, f(2).t("amanecer") + 0.2), r = ap(t, f(2).t("amanecer") - 0.15, f(2).t("amanecer") + 0.4);
  SOL(g, 540, mz(1250, 900, s), mz(80, 120, r), 0.6 + 0.4 * s);
  k.rayosLuz(g, t, 540, mz(1250, 900, s), Math.PI / 2, 1400, 1700, 0.7 * r, "255,214,150", 12);
  ROTULO(g, "GRACIAS", 540, 520, 120, ap(t, f(2).t("gracias") - 0.1, f(2).t("gracias") + 0.25) * (1 - ap(t, f(2).t("amanecer"), Tfin)));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.75, bokeh: 0.4 });
}
