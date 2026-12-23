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
// «…y esas batallas que enfrento en silencio.» Zoom: de noche, el hombre solo en la cama; una nube oscura encima con un rayo; con «silencio» todo se calla y queda una vela.
export const desde = (vv) => vv.frase(3).t("y");
export const entrada = "zoom";
const T0 = f(3).t("y"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-noche", t, T0, Tfin, { z0: 1.0, z1: 1.14, oscuro: 0.55 });
  p.quien(g, t, EL, 540, 1850, 1.15, { postura: "sentada", silla: false, cara: "triste", pose: "se abraza" });
  const n = ap(t, f(3).t("batallas") - 0.3, f(3).t("batallas") + 0.2) * (1 - ap(t, f(3).t("silencio"), Tfin - 0.15));
  p.nubeOscura(g, t, 540, 820, 260, n, ap(t, f(3).t("enfrento") - 0.1, f(3).t("enfrento") + 0.15) * (1 - ap(t, f(3).t("en"), f(3).t("silencio"))));
  const vl = ap(t, f(3).t("silencio") - 0.1, f(3).t("silencio") + 0.3);
  k.luzCalida(g, 850, 1500, 380, 0.8 * vl); k.objeto(g, "vela", 850, 1560, 0.9 * Math.max(0.01, vl));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.3 });
}
