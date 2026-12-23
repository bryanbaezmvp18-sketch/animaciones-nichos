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
// «…y cada esfuerzo tiene valor ante tus ojos.» Zoom: una balanza dorada bajo la luz del cielo; caen en ella gotas de oro (lágrimas y sudor) y la balanza se inclina y brilla.
export const desde = (vv) => vv.frase(8).t("y");
export const entrada = "zoom";
const T0 = f(8).t("y"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#3a2a40", "#0c0810");
  const va = ap(t, f(8).t("valor") - 0.3, f(8).t("valor") + 0.3), oj = ap(t, f(8).t("ojos") - 0.3, Tfin);
  k.rayosLuz(g, t, 540, -100, Math.PI / 2, 800, 1700, 0.3 + 0.5 * oj);
  k.brillo(g, 540, 200, 500 * oj, "255,240,200", 0.7);
  p.balanza(g, t, 540, 1050, 1.5, va);
  for (let i = 0; i < 6; i++) { const ph = tr(t, T0 + i * 0.25, T0 + i * 0.25 + 0.6); if (ph <= 0 || ph >= 1) continue; g.fillStyle = "#ffd86a"; k.brillo(g, 320, 700 + ph * 420, 40, "255,220,120", 1); g.beginPath(); g.ellipse(320, 700 + ph * 420, 12, 17, 0, 0, Math.PI * 2); g.fill(); }
  ROTULO(g, "VALOR", 540, 560, 120, va);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
