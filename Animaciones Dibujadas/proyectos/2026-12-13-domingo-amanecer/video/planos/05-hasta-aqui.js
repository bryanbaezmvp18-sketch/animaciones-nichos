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
// «…y por permitirme llegar hasta aquí.» Barrido: un camino con huellas de luz que llegan hasta un hombre de frente, en la cima, que abre los brazos.
export const desde = (vv) => vv.frase(2).t("y");
export const entrada = "barrido";
const T0 = f(2).t("y"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.fondo(g, "desierto-camino", t, T0, Tfin, { z0: 1.0, z1: 1.08, oscuro: 0.1 });
  p.huellas(g, t, [[300, 1880, 1.3], [430, 1800, 1.2], [360, 1720, 1.1], [480, 1650, 1.0], [420, 1580, 0.9], [520, 1520, 0.8]], tr(t, T0, f(2).t("llegar") + 0.2));
  const b = ap(t, f(2).t("hasta") - 0.1, f(2).t("aqui") + 0.2);
  k.brillo(g, 560, 1150, 500 * b, "255,230,170", 0.7);
  p.quien(g, t, EL, 560, 1480, 0.85, { cara: k.expresion("neutra", "feliz", b), pose: k.poseFrente("abajo", "brazos abiertos", b) });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
