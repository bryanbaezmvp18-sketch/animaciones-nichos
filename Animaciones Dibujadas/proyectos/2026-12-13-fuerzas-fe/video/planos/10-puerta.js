import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
const OCRE = { chaqueta: "#c0842a", chaqueta2: "#8a5a1a", claro: "#e8b060" };
const PROTA = { tipo: "hombre", ropa: { ...OCRE, pelo: "#1c1512" } };
const NINO = { tipo: "nino", ropa: { ...OCRE, pantalon: "#3a3a4a", pantalon2: "#2a2a36" } };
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
// «Si alguna puerta se cierra,» Barrido hacia abajo: frente a él, una gran puerta de madera se cierra de golpe.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "barrido-abajo";
const T0 = f(4).inicio, Tfin = f(4).t("ayudame");
export function dibuja(g, t) {
  p.oscuro(g, "#3a2a22", "#0e0806");
  const ci = ap(t, f(4).t("puerta") - 0.1, f(4).t("cierra") + 0.1), go = ap(t, f(4).t("cierra"), f(4).t("cierra") + 0.15) * (1 - ap(t, f(4).t("cierra") + 0.15, f(4).t("cierra") + 0.5));
  g.save(); g.translate(Math.sin(t * 60) * 10 * go, 0);
  g.fillStyle = "#fff1cf"; g.fillRect(320, 420, 440, 1300); k.brillo(g, 540, 1000, 500 * (1 - ci), "255,220,150", 0.7);
  g.fillStyle = "#6a3e22"; g.save(); g.translate(320, 420); g.scale(mz(0.15, 1, ci), 1); g.fillRect(0, 0, 440, 1300); g.fillStyle = "#4a2a16"; g.fillRect(40, 60, 360, 500); g.fillRect(40, 700, 360, 520); g.restore();
  g.strokeStyle = "#2a1a10"; g.lineWidth = 24; g.strokeRect(308, 408, 464, 1324); g.restore();
  fig(g, t, PROTA, 540, 1900, 0.9, { cara: k.expresion("esperanza", "triste", ci), pose: "abajo" });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.3 });
}
