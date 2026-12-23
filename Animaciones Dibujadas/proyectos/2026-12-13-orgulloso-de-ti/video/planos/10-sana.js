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
// «Padre celestial, sana las heridas que todavía guardan en silencio.» Zoom: el hombre con la mano en el pecho; su corazón tiene grietas; una mano de luz baja, lo toca y las grietas se cierran.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "zoom";
const T0 = f(6).inicio, Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a2438", "#0a0810");
  k.rayosLuz(g, t, 540, -100, Math.PI / 2, 600, 1700, 0.4 * ap(t, f(6).t("celestial") - 0.3, f(6).t("celestial") + 0.3));
  ZOOM(g, 540, 1300, mz(1.0, 1.15, su(u(t))), () => {
    const s = fig(g, t, PROTA, 540, 1880, 1.2, { cara: k.expresion("triste", "paz", ap(t, f(6).t("heridas"), Tfin)), pose: "mano al pecho" });
    const sa = ap(t, f(6).t("sana") - 0.2, f(6).t("silencio") + 0.3);
    p.corazonLuz(g, s.cabeza[0], s.cabeza[1] + 330, 75, { grieta: 1 - sa, al: 0.6 + 0.4 * sa });
    m.manoLuz(g, mz(820, 640, ap(t, f(6).t("sana") - 0.4, f(6).t("sana"))), mz(600, s.cabeza[1] + 260, ap(t, f(6).t("sana") - 0.4, f(6).t("sana"))), 1.0, -0.6, ap(t, f(6).t("celestial"), f(6).t("sana")));
  });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
