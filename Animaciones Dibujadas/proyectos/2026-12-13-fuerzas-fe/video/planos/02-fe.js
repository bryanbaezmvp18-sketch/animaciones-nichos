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
// «…que nunca se termine mi fe en ti.» Destello: de rodillas bajo la lluvia, en sus manos se enciende una llamita de luz que crece y lo ilumina; aparece FE.
export const desde = (vv) => vv.frase(1).t("que");
export const entrada = "destello";
const T0 = f(1).t("que"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.fondo(g, "calle-noche-lluvia", t, T0, Tfin, { z0: 1.1, z1: 1.2, oscuro: 0.3 });
  p.lluvia(g, t, 1 - 0.6 * ap(t, f(1).t("fe"), Tfin));
  const fe = ap(t, f(1).t("nunca") - 0.2, f(1).t("fe") + 0.3);
  const s = fig(g, t, PROTA, 540, 1880, 1.2, { postura: "arrodillada", cara: k.expresion("triste", "esperanza", fe), pose: "sostiene", luz: fe });
  const fx = s.cabeza[0], fy = s.cabeza[1] + 380;
  k.brillo(g, fx, fy, mz(80, 600, fe), "255,200,110", 1);
  { const h = (50 + 70 * fe) * (1 + 0.08 * Math.sin(t * 13)); g.save(); g.translate(fx, fy); const gf = g.createRadialGradient(0, -h * 0.3, 0, 0, -h * 0.3, h); gf.addColorStop(0, "#fff6d0"); gf.addColorStop(0.5, "#ffc04a"); gf.addColorStop(1, "rgba(255,120,40,0)"); g.fillStyle = gf; g.beginPath(); g.moveTo(0, -h * 1.3); g.quadraticCurveTo(h * 0.55, -h * 0.2, 0, h * 0.25); g.quadraticCurveTo(-h * 0.55, -h * 0.2, 0, -h * 1.3); g.fill(); g.restore(); }
  ROTULO(g, "FE", 540, 580, 170, ap(t, f(1).t("fe") - 0.1, f(1).t("fe") + 0.2));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.7, bokeh: 0.5 });
}
