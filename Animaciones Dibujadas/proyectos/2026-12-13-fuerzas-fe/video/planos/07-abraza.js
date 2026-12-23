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
// «Padre amado, abraza mi corazón cuando me sienta solo,» Fundido: solo en una banca del parque al atardecer; una luz dorada baja y lo envuelve como un abrazo; su corazón se enciende.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "fundido";
const T0 = f(3).inicio, Tfin = f(3).t("ilumina");
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.14, z1: 1.04 });
  const ab = ap(t, f(3).t("abraza") - 0.3, f(3).t("corazon") + 0.3);
  g.fillStyle = "#6a4a2a"; g.fillRect(260, 1640, 560, 30); g.fillRect(260, 1560, 560, 20);
  const s = fig(g, t, PROTA, 540, 1880, 1.15, { postura: "sentada", silla: false, cara: k.expresion("triste", "paz", ab), pose: k.poseFrente("se abraza", "manos al pecho", ab) });
  k.brillo(g, 540, 1350, 650 * ab, "255,220,150", 0.7);
  g.save(); g.strokeStyle = `rgba(255,225,160,${0.8 * ab})`; g.lineWidth = 26; g.lineCap = "round"; g.shadowColor = "#ffd890"; g.shadowBlur = 40;
  g.beginPath(); g.arc(540, s.cabeza[1] + 300, 260, Math.PI * (1 - ab * 0.45), Math.PI); g.stroke(); g.beginPath(); g.arc(540, s.cabeza[1] + 300, 260, 0, Math.PI * ab * 0.45); g.stroke(); g.restore();
  p.corazonLuz(g, s.cabeza[0], s.cabeza[1] + 330, 55, { al: ab });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
