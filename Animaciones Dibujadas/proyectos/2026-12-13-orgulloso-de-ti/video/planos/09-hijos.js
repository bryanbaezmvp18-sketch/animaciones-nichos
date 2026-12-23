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
// «Por aquellos hijos que solo querían escuchar de sus padres cuánto valían.» Barrido vertical: en la cocina, el niño le enseña un dibujo a su papá, que sigue leyendo el periódico; con «valían» el niño baja el dibujo y se le cae.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido-v";
const T0 = f(5).inicio, Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.fondo(g, "cocina-dia", t, T0, Tfin, { z0: 1.0, z1: 1.2 });
  g.save(); const zc = mz(1.0, 1.2, su(u(t))); g.translate(520, 1500); g.scale(zc, zc); g.translate(-520, -1500);
  fig(g, t, PAPA, 720, 1880, 1.15, { postura: "sentada", silla: true, cara: "neutra", pose: "lee biblia", giro: -0.3 });
  ESCRITORIO(g, 1600);
  const ca = ap(t, f(5).t("valian") - 0.2, f(5).t("valian") + 0.5), mu = ap(t, f(5).t("querian") - 0.3, f(5).t("escuchar"));
  fig(g, t, NINO, 330, 1880 - 40 * Math.abs(Math.sin(t * 5)) * (1 - ca), 1.05, { cara: k.expresion("esperanza", "triste", ca), pose: ca > 0.4 ? "abajo" : "sostiene", giro: 0.3 });
  g.save(); g.translate(mz(400, 360, ca), mz(mz(1500, 1250, mu), 1840, ca)); g.rotate(ca * 1.2); g.fillStyle = "#fffaf0"; g.fillRect(-110, -80, 220, 160);
  g.fillStyle = "#f2b030"; g.beginPath(); g.arc(-50, -30, 30, 0, Math.PI * 2); g.fill(); k.figura(g, 10, 70, { ...PAPA, esc: 0.12, t, cara: "sonrie" }); k.figura(g, 60, 70, { ...NINO, esc: 0.1, t, cara: "ríe" }); g.restore(); g.restore();
  p.velo(g);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
