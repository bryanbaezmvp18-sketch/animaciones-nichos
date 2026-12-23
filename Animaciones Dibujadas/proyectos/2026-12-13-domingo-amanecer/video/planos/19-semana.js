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
// «Y si mañana comienza una nueva semana llena de desafíos,» Barrido hacia abajo: un calendario arranca la hoja del domingo y aparece LUNES; detrás, un camino de montaña lleno de piedras.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "barrido-abajo";
const T0 = f(9).inicio, Tfin = f(9).t("danos");
export function dibuja(g, t) {
  p.fondo(g, "camino-niebla", t, T0, Tfin, { z0: 1.0, z1: 1.1, oscuro: 0.3 });
  const r = ap(t, f(9).t("manana") - 0.1, f(9).t("comienza") + 0.2), d = ap(t, f(9).t("desafios") - 0.4, f(9).t("desafios") + 0.2);
  [[230, 1700, 1.6], [520, 1600, 1.2], [820, 1720, 1.8], [400, 1460, 0.9], [700, 1420, 0.8]].forEach(([x, y, e], i) => { const a = ap(d, i * 0.1, i * 0.1 + 0.5); if (a > 0.01) k.objeto(g, "piedra", x, y + 60 * (1 - a), e * a); });
  g.save(); g.translate(540, mz(820, 700, d)); g.scale(mz(1, 0.7, d), mz(1, 0.7, d));
  g.fillStyle = "#fbf6ec"; g.fillRect(-230, -220, 460, 440); g.fillStyle = "#C9372C"; g.fillRect(-230, -220, 460, 110);
  g.fillStyle = "#fff"; g.font = "900 70px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(r < 0.5 ? "DOMINGO" : "LUNES", 0, -165);
  g.fillStyle = "#2a2230"; g.font = "900 200px Figtree"; g.fillText(r < 0.5 ? "7" : "1", 0, 60);
  if (r > 0 && r < 1) { g.save(); g.translate(0, -110); g.rotate(-0.8 * r); g.globalAlpha = 1 - r; g.fillStyle = "#fbf6ec"; g.fillRect(-230, 0, 460, 330); g.restore(); }
  g.restore();
  p.velo(g);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
