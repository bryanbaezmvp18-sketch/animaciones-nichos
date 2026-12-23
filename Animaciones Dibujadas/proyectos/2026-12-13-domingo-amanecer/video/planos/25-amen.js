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
// «En el nombre de Jesús, amén.» Fundido: una cruz en la colina con el sol detrás y rayos; con «amén» aparece AMÉN en letras de luz.
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "fundido";
const T0 = f(12).inicio, Tfin = v.duracion;
export function dibuja(g, t) {
  p.fondo(g, "cruz-colina", t, T0, Tfin, { z0: 1.35, z1: 1.0 });
  const j = ap(t, f(12).t("jesus") - 0.3, f(12).t("jesus") + 0.4);
  k.rayosLuz(g, t, 540, 820, Math.PI / 2, 1400, 1700, 0.3 + 0.5 * j, "255,220,160", 14);
  k.brillo(g, 540, 820, 600, "255,230,170", 0.4 + 0.4 * j);
  ROTULO(g, "JESÚS", 540, 520, 120, j * (1 - ap(t, f(12).t("amen") - 0.2, f(12).t("amen"))));
  ROTULO(g, "AMÉN", 540, 520, 160, ap(t, f(12).t("amen") - 0.05, f(12).t("amen") + 0.3));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.7, bokeh: 0.5 });
}
