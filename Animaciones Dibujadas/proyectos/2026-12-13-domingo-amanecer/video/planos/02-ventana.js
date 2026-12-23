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
// «…y antes de comenzar este día quiero pedirte algo muy especial» Una mujer, de frente, junto a la ventana con la luz de la mañana; junta las manos y se arrodilla para orar.
export const desde = (vv) => vv.frase(1).t("y");
export const entrada = "barrido";
const T0 = f(1).t("y"), Tfin = f(1).t("por");
export function dibuja(g, t) {
  p.ventanaManana(g, t, ap(t, T0, f(1).t("dia") + 0.3));
  k.luzCalida(g, 540, 1000, 800, 0.7);
  const r = ap(t, f(1).t("quiero") - 0.2, f(1).t("especial"));
  p.quien(g, t, ELLA, 540, 1820, 1.2, { cara: k.expresion("paz", "ora", r), pose: k.poseFrente("mano al pecho", "orando", r), postura: r * 0.9 });
  k.brillo(g, 540, 1150, 300 * ap(t, f(1).t("especial") - 0.2, f(1).t("especial") + 0.3), "255,240,200", 0.7);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
