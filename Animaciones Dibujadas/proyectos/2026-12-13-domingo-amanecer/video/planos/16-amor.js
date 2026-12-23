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
// «…ni el amor en nuestros hogares.» Zoom: la familia se abraza en el comedor y suben corazones.
export const desde = (vv) => vv.frase(7).t("ni");
export const entrada = "zoom";
const T0 = f(7).t("ni"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.fondo(g, "comedor-dia", t, T0, Tfin, { z0: 1.0, z1: 1.08, oscuro: 0.15 });
  k.luzCalida(g, 540, 1300, 800, 0.7);
  const j = ap(t, T0, f(7).t("amor") + 0.3);
  k.abrazoLado(g, t, { tipo: "mujer", pelo: "largo" }, { tipo: "hombre" }, 540, 1800, 1.1, { juntos: j, caraA: "feliz", caraB: "paz" });
  p.quien(g, t, { tipo: "nina" }, 540, 1840, 0.75, { cara: "ríe", pose: "brazos abiertos", semilla: 4 });
  p.corazonesSuben(g, t, 540, 1200, tr(t, f(7).t("amor") - 0.2, Tfin + 0.6));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
