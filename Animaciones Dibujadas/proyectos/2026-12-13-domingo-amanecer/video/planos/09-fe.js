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
// «…sino con fe y esperanza.» Destello: las nubes se abren y entra el sol; la mujer abre los brazos con cara de esperanza; FE y ESPERANZA en letras de luz.
export const desde = (vv) => vv.frase(4).t("sino");
export const entrada = "destello";
const T0 = f(4).t("sino"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.fondo(g, "cielo-nubes", t, T0, Tfin, { z0: 1.1, z1: 1.0 });
  SOL(g, 540, 330, 100, 1);
  k.rayosLuz(g, t, 540, 330, Math.PI / 2, 1300, 1600, 0.7, "255,220,160", 12);
  const a = ap(t, T0, f(4).t("fe") + 0.2);
  p.quien(g, t, ELLA, 540, 1860, 1.2, { cara: k.expresion("sorpresa", "esperanza", a), pose: k.poseFrente("abajo", "brazos abiertos", a), luz: 0.6 });
  ROTULO(g, "FE", 540, 560, 150, ap(t, f(4).t("fe") - 0.1, f(4).t("fe") + 0.2), "#c0621e");
  ROTULO(g, "ESPERANZA", 540, 720, 110, ap(t, f(4).t("esperanza") - 0.1, f(4).t("esperanza") + 0.25));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.75, bokeh: 0.5 });
}
