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
// «…y consuelo a quien hoy tiene el corazón triste.» Zoom: una joven llora de frente; una mano de luz baja hasta su hombro y su corazón agrietado se enciende.
export const desde = (vv) => vv.frase(6).t("y");
export const entrada = "zoom";
const T0 = f(6).t("y"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-dia", t, T0, Tfin, { z0: 1.1, z1: 1.18, oscuro: 0.45 });
  const c = ap(t, f(6).t("consuelo") - 0.2, f(6).t("consuelo") + 0.5), h = ap(t, f(6).t("corazon") - 0.2, f(6).t("triste") + 0.3);
  const s = p.quien(g, t, { tipo: "joven-chica" }, 540, 1900, 1.25, { cara: k.expresion("llora", "paz", h), pose: k.poseFrente("seca lágrima", "mano al pecho", h) });
  m.manoLuz(g, mz(900, 700, c), mz(500, 1000, c), 1.0, -0.5, c);
  p.corazonLuz(g, 540, 1350, 70, { grieta: 1 - h, al: 0.4 + 0.6 * ap(t, f(6).t("corazon") - 0.3, f(6).t("corazon")) });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
