import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
const VERDE = { chaqueta: "#3f8a6a", chaqueta2: "#2a604a", claro: "#6ab894" };
const PROTA = { tipo: "hombre", ropa: { ...VERDE, pelo: "#1c1512" } };
const NINO = { tipo: "nino", ropa: { ...VERDE, pantalon: "#3a3a4a", pantalon2: "#2a2a36" } };
const PAPA = { tipo: "hombre", bigote: true, ropa: { chaqueta: "#6a4a32", chaqueta2: "#4a3222", claro: "#8a6a4a", pelo: "#3a3a3a" } };
const fig = (g, t, P, x, suelo, esc, o = {}) => p.quien(g, t, P, x, suelo, esc, o);
const ZOOM = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const GLOBO = (g, txt, x, y, al, cola = -1, tam = 58, fondo = "#fffaf0", tinta = "#3a2418") => {
  if (al <= 0.01) return; g.save(); g.globalAlpha *= Math.min(1, al); g.font = `800 ${tam}px Figtree`;
  const w = g.measureText(txt).width + 70, h = tam + 54, e = 0.7 + 0.3 * su(Math.min(1, al * 1.4));
  g.translate(x, y); g.scale(e, e); g.shadowColor = "rgba(0,0,0,0.25)"; g.shadowBlur = 24; g.fillStyle = fondo;
  g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, h / 2); g.fill();
  g.beginPath(); g.moveTo(cola * 40, h / 2 - 6); g.lineTo(cola * 90, h / 2 + 50); g.lineTo(cola * 90 - cola * 70, h / 2 - 6); g.fill();
  g.shadowBlur = 0; g.fillStyle = tinta; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, 4); g.restore(); };
const ROTULO = (g, txt, x, y, tam, al, col = "#fff4dc") => { if (al <= 0) return; g.save(); g.globalAlpha *= Math.min(1, al); g.font = `900 ${tam}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "rgba(255,170,110,0.95)"; g.shadowBlur = 40; g.fillStyle = col; const e = 0.85 + 0.15 * al; g.translate(x, y); g.scale(e, e); g.fillText(txt, 0, 0); g.restore(); };
const ESCRITORIO = (g, y = 1560) => { g.fillStyle = "#7a4a28"; g.fillRect(-20, y, 1120, 40); g.fillStyle = "#4a2c18"; g.fillRect(-20, y + 40, 1120, 1920 - y); };
const DIPLOMA = (g, x, y, s, al = 1) => { if (al <= 0) return; g.save(); g.globalAlpha *= al; g.translate(x, y); g.scale(s, s); g.fillStyle = "#fbf3dc"; g.fillRect(-120, -80, 240, 160); g.strokeStyle = "#c8a04a"; g.lineWidth = 8; g.strokeRect(-108, -68, 216, 136); g.fillStyle = "#3a2a20"; for (let i = 0; i < 3; i++) g.fillRect(-70, -30 + i * 26, 140, 8); g.fillStyle = "#C9372C"; g.beginPath(); g.arc(70, 50, 22, 0, Math.PI * 2); g.fill(); g.restore(); };
// «Recuérdales que no necesitan ser perfectos para merecer amor.» Barrido: una lista de «perfecto» llena de cruces rojas; con «amor» un sello de corazón dorado cae encima.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido";
const T0 = f(7).inicio, Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.fondo(g, "oficina-dia", t, T0, Tfin, { z0: 1.0, z1: 1.08, oscuro: 0.45 });
  const w = tr(t, f(7).t("necesitan") - 0.2, f(7).t("perfectos") + 0.3), sl = ap(t, f(7).t("amor") - 0.25, f(7).t("amor") + 0.05);
  g.save(); g.translate(540, 1100); g.rotate(-0.04); g.fillStyle = "#fbf6ec"; g.fillRect(-340, -460, 680, 920);
  g.fillStyle = "#3a2a20"; g.font = "900 64px Figtree"; g.textAlign = "center"; g.fillText("PERFECTO", 0, -360);
  ["Sin errores", "Siempre fuerte", "Nunca cansado", "El mejor"].forEach((s, i) => { const y = -220 + i * 140; g.fillStyle = "#3a2a20"; g.font = "700 48px Figtree"; g.textAlign = "left"; g.fillText(s, -230, y);
    const a = ap(w, i * 0.2, i * 0.2 + 0.25); if (a > 0) { g.strokeStyle = "#e0402a"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(-300, y - 40); g.lineTo(mz(-300, -250, a), mz(y - 40, y + 5, a)); g.moveTo(-250, y - 40); g.lineTo(mz(-250, -300, a), mz(y - 40, y + 5, a)); g.stroke(); } });
  g.restore();
  if (sl > 0) { g.save(); g.translate(540, 1150); const e = mz(2.2, 1, sl); g.scale(e, e); g.globalAlpha = sl; p.corazonLuz(g, 0, 0, 190, { al: 1 }); g.restore(); k.brillo(g, 540, 1150, 500 * sl, "255,200,150", 0.6); }
  ROTULO(g, "AMOR", 540, 1150, 100, ap(t, f(7).t("amor"), f(7).t("amor") + 0.2));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
