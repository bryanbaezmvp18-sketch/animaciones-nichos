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
// «Hay personas que han pasado toda su vida esforzándose,» De noche, un hombre de camisa verde trabaja en su escritorio bajo la lámpara; las hojas se apilan, el reloj gira rápido y él se seca el sudor; la cámara se acerca.
export const desde = 0;
const T0 = 0, Tfin = f(1).t("esperando");
export function dibuja(g, t) {
  p.fondo(g, "oficina-noche", t, T0, Tfin, { z0: 1.2, z1: 1.05 });
  ZOOM(g, 540, 1300, mz(1.25, 1.0, su(u(t))), () => {
    k.luzCalida(g, 760, 1150, 520, 0.9);
    fig(g, t, PROTA, 470, 1880, 1.15, { postura: "sentada", silla: true, cara: k.expresion("cansada", "preocupada", ap(t, f(1).t("esforzandose") - 0.3, f(1).t("esforzandose") + 0.3)), pose: "abajo", inclina: 0.06 + 0.05 * Math.sin(t * 9), giro: 0.15 * Math.sin(t * 2.5) });
    ESCRITORIO(g);
    for (let i = 0; i < 6; i++) { const ph = (t * 0.7 + i / 6) % 1; g.save(); g.translate(mz(820, 120 + i * 140, ph), mz(1400, 300 + (i % 3) * 120, ph)); g.rotate(ph * 6 + i); g.globalAlpha = Math.sin(ph * Math.PI); g.fillStyle = "#f4efe4"; g.fillRect(-60, -80, 120, 160); g.fillStyle = "#9a9a9a"; for (let j = 0; j < 4; j++) g.fillRect(-40, -50 + j * 28, 80, 6); g.restore(); }
    const n = Math.floor(mz(2, 9, u(t)));
    for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? "#f4efe4" : "#e8e0d0"; g.fillRect(700 + Math.sin(i * 7) * 10, 1540 - i * 16, 220, 14); }
    k.objeto(g, "lampara", 900, 1420, 0.9);
    g.save(); g.translate(230, 760); g.fillStyle = "#fbf6ec"; g.beginPath(); g.arc(0, 0, 110, 0, Math.PI * 2); g.fill(); g.strokeStyle = "#3a2a20"; g.lineWidth = 10; g.stroke(); g.lineCap = "round";
    g.save(); g.rotate(t * 8); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -85); g.stroke(); g.restore(); g.save(); g.rotate(t * 0.8); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -55); g.stroke(); g.restore(); g.restore();
  });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
