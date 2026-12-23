import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
const BLUSA = { chaqueta: "#d0644e", chaqueta2: "#9a4434", claro: "#f0927a" };
const MAMA = { tipo: "mujer", pelo: "largo", rebozo: "#7a3a5a", ropa: { ...BLUSA, pelo: "#5a3218" } };
const MAMA_V = { tipo: "abuela", pelo: "moño", rebozo: "#7a3a5a", ropa: { ...BLUSA, pelo: "#d8d4d0" } };
const CAMISA = { chaqueta: "#3a78b8", chaqueta2: "#285684", claro: "#6aa0d8" };
const NINO = { tipo: "nino", ropa: { ...CAMISA, pantalon: "#3a3a4a", pantalon2: "#2a2a36" } };
const HIJO = { tipo: "hombre", ropa: { ...CAMISA } };
const fig = (g, t, P, x, suelo, esc, o = {}) => p.quien(g, t, P, x, suelo, esc, o);
const GLOBO = (g, txt, x, y, al, cola = -1, tam = 58, fondo = "#fffaf0", tinta = "#3a2418") => {
  if (al <= 0.01) return; g.save(); g.globalAlpha *= Math.min(1, al); g.font = `800 ${tam}px Figtree`;
  const w = g.measureText(txt).width + 70, h = tam + 54, e = 0.7 + 0.3 * su(Math.min(1, al * 1.4));
  g.translate(x, y); g.scale(e, e); g.shadowColor = "rgba(0,0,0,0.25)"; g.shadowBlur = 24; g.fillStyle = fondo;
  g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, h / 2); g.fill();
  g.beginPath(); g.moveTo(cola * 40, h / 2 - 6); g.lineTo(cola * 90, h / 2 + 50); g.lineTo(cola * 90 - cola * 70, h / 2 - 6); g.fill();
  g.shadowBlur = 0; g.fillStyle = tinta; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, 4); g.restore(); };
const RECUERDO = (g, al = 1) => { if (al <= 0) return; g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = `rgba(255,214,160,${0.45 * al})`; g.fillRect(0, 0, 1080, 1920); g.globalCompositeOperation = "source-over";
  const vg = g.createRadialGradient(540, 1000, 500, 540, 1000, 1250); vg.addColorStop(0, "rgba(60,30,10,0)"); vg.addColorStop(1, `rgba(60,30,10,${0.55 * al})`); g.fillStyle = vg; g.fillRect(0, 0, 1080, 1920); g.restore(); };
const ONDAS = (g, t, x, y, al, ang = 0) => { if (al <= 0) return; g.save(); g.translate(x, y); g.rotate(ang); g.lineCap = "round";
  for (let i = 0; i < 5; i++) { const ph = ((t * 0.9 + i / 5) % 1); g.strokeStyle = `rgba(255,214,140,${al * (1 - ph) * 0.9})`; g.lineWidth = 10; g.shadowColor = "#ffd890"; g.shadowBlur = 20; g.beginPath(); g.arc(0, 0, 60 + ph * 320, -0.55, 0.55); g.stroke(); } g.restore(); };
const CEL = (g, t, x, y, s, { txt = "Mamá ❤", sub = "llamada entrante", vibra = 0, rechaza = 0, contesta = 0, al = 1 } = {}) => {
  if (al <= 0) return; g.save(); g.globalAlpha *= al; g.translate(x + Math.sin(t * 60) * 7 * vibra, y); g.rotate(Math.sin(t * 45) * 0.03 * vibra); g.scale(s, s);
  g.shadowColor = "rgba(0,0,0,0.4)"; g.shadowBlur = 40; g.fillStyle = "#1b1b22"; g.beginPath(); g.roundRect(-170, -330, 340, 660, 50); g.fill(); g.shadowBlur = 0;
  const gr = g.createLinearGradient(0, -300, 0, 300); gr.addColorStop(0, "#3a4a7a"); gr.addColorStop(1, "#1e2440"); g.fillStyle = gr; g.beginPath(); g.roundRect(-152, -310, 304, 620, 38); g.fill();
  g.fillStyle = "#f0c8a8"; g.beginPath(); g.arc(0, -150, 62, 0, Math.PI * 2); g.fill(); g.fillStyle = "#dcd6d0"; g.beginPath(); g.arc(0, -172, 52, Math.PI, 0); g.fill();
  g.fillStyle = "#fff"; g.textAlign = "center"; g.font = "800 48px Figtree"; g.fillText(txt, 0, -40); g.font = "600 26px Figtree"; g.fillStyle = "rgba(255,255,255,0.75)"; g.fillText(sub, 0, 0);
  const r = 46; g.fillStyle = `rgba(224,72,60,${1})`; g.beginPath(); g.arc(-80, 210, r * (1 + 0.25 * rechaza), 0, Math.PI * 2); g.fill();
  g.fillStyle = "#3ac060"; g.beginPath(); g.arc(80, 210, r * (1 + 0.25 * contesta), 0, Math.PI * 2); g.fill();
  g.strokeStyle = "#fff"; g.lineWidth = 8; g.beginPath(); g.moveTo(-100, 210); g.lineTo(-60, 210); g.stroke(); g.beginPath(); g.arc(80, 210, 18, 0.3, Math.PI - 0.3); g.stroke();
  if (rechaza > 0) { g.fillStyle = `rgba(20,20,30,${0.6 * rechaza})`; g.beginPath(); g.roundRect(-152, -310, 304, 620, 38); g.fill(); }
  g.restore(); };
const ROTULO = (g, txt, x, y, tam, al, col = "#fff4dc") => { if (al <= 0) return; g.save(); g.globalAlpha *= Math.min(1, al); g.font = `900 ${tam}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "rgba(255,170,110,0.95)"; g.shadowBlur = 40; g.fillStyle = col; const e = 0.85 + 0.15 * al; g.translate(x, y); g.scale(e, e); g.fillText(txt, 0, 0); g.restore(); };
// «¿Recuerdas cuando te decía: «Abrígate, que hace frío»,» Recuerdo (color cálido): en la puerta de la casa, la mamá joven le pone el rebozo y la chamarra al niño que tirita; sale vaho de su boca.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "fundido";
const T0 = f(3).inicio, Tfin = f(3).t("ten");
export function dibuja(g, t) {
  p.fondo(g, "casa-humilde", t, T0, Tfin, { z0: 1.15, z1: 1.05 });
  k.particulas(g, t, { tipo: "nieve", n: 30, al: 0.5 });
  const a = ap(t, f(3).t("abrigate") - 0.2, f(3).t("frio"));
  fig(g, t, MAMA, 680, 1860, 1.15, { cara: "preocupada", pose: k.poseFrente("abajo", "sostiene", a), habla: 0.7, giro: -0.25, inclina: 0.1 * a });
  const sn = fig(g, t, { ...NINO, ropa: { ...NINO.ropa, chaqueta: mz(0, 1, a) > 0.5 ? "#a0522d" : NINO.ropa.chaqueta } }, 360, 1860, 1.05, { cara: k.expresion("triste", "sonrie", a), pose: a > 0.5 ? "se abraza" : "abajo", giro: 0.25 });
  for (let i = 0; i < 3; i++) { const ph = (t * 0.8 + i / 3) % 1; g.fillStyle = `rgba(255,255,255,${0.35 * (1 - ph) * (1 - a)})`; g.beginPath(); g.arc(sn.cabeza[0] + 50 + ph * 60, sn.cabeza[1] + 30 - ph * 60, 14 + ph * 30, 0, Math.PI * 2); g.fill(); }
  GLOBO(g, "¡Abrígate, que hace frío!", 620, 640, ap(t, f(3).t("abrigate") - 0.1, f(3).t("abrigate") + 0.2) * 1.4, 1);
  RECUERDO(g, 1);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
