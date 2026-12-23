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
// «Dale descanso a quien terminó la semana agotado» Fundido: un trabajador llega cansado a la sala con la batería en rojo; se sienta en el sofá, cierra los ojos y la batería se llena.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "fundido";
const T0 = f(6).inicio, Tfin = f(6).t("y");
export function dibuja(g, t) {
  p.fondo(g, "sala-dia", t, T0, Tfin, { z0: 1.08, z1: 1.02, oscuro: 0.3 });
  const d = ap(t, f(6).t("descanso") - 0.3, f(6).t("descanso") + 0.4), c = ap(t, f(6).t("agotado"), Tfin - 0.1);
  k.objeto(g, "sofa", 540, 1800, 2.4);
  p.quien(g, t, { tipo: "obrero" }, 540, 1840, 1.1, { postura: d > 0.5 ? "sentada" : "de pie", silla: false, cara: c > 0.3 ? "paz" : "cansada", pose: "abajo", inclina: 0.1 * d });
  const nivel = mz(0.12, 1, c), bx = 820, by = 640;
  g.save(); g.lineWidth = 10; g.strokeStyle = "#fff"; g.strokeRect(bx - 90, by - 45, 180, 90); g.fillStyle = "#fff"; g.fillRect(bx + 90, by - 18, 16, 36);
  g.fillStyle = nivel < 0.3 ? "#e04a3a" : nivel < 0.7 ? "#f0b030" : "#4ac060"; g.fillRect(bx - 80, by - 35, 160 * nivel, 70); g.restore();
  p.zzz(g, t, 650, 1200, c);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
