import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…y emprendieron un largo camino hacia Egipto.» Barrido: siluetas de la familia contra la luna cruzan el desierto; a lo lejos aparecen las pirámides de Egipto.
export const desde = (vv) => vv.frase(8).t("emprendieron");
export const entrada = "barrido";
const T0 = f(8).t("emprendieron"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  const sk = g.createLinearGradient(0, 0, 0, 1500); sk.addColorStop(0, "#0e1230"); sk.addColorStop(1, "#3a3a6a"); g.fillStyle = sk; g.fillRect(0, 0, 1080, 1920);
  p.titilan(g, t, { n: 60 });
  g.fillStyle = "#f6f0dc"; g.beginPath(); g.arc(540, 1050, 260, 0, Math.PI * 2); g.fill(); k.brillo(g, 540, 1050, 420, "255,250,230", 0.5);
  const e = ap(t, f(8).t("hacia") - 0.3, f(8).t("egipto") + 0.2);
  g.save(); g.globalAlpha = e; p.piramide(g, mz(1250, 880, e), 1350, 0.6, "#2a2440", "#1c1830"); p.piramide(g, mz(1350, 1010, e), 1360, 0.4, "#2a2440", "#1c1830"); g.restore();
  g.fillStyle = "#14101c"; g.beginPath(); g.moveTo(0, 1350); g.quadraticCurveTo(540, 1260, 1080, 1360); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.fill();
  const x = mz(120, 640, u(t)), pa = t * 5;
  g.save(); g.filter = "brightness(0.12)";
  k.objeto(g, "burro", x - 240, 1420, 1.0);
  p.fig(g, t, p.MARIA, x, 1440, 0.62, { cara: "paz", pose: "sostiene", bebe: { cara: "paz" }, giro: 0.45, paso: pa + 1 });
  p.fig(g, t, p.JOSE, x + 150, 1440, 0.66, { cara: "paz", pose: "con bastón", baston: true, giro: 0.45, paso: pa });
  g.restore();
  p.velo(g);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
