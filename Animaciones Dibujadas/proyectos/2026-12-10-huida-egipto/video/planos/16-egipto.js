import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Mientras tanto, Jesús y su familia permanecieron refugiados en Egipto.» Barrido: en Egipto, a la sombra de una palmera junto al Nilo, la Sagrada Familia descansa a salvo; atrás, las pirámides al sol.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "barrido";
const T0 = f(11).inicio, Tfin = f(12).inicio;
export function dibuja(g, t) {
  const sk = g.createLinearGradient(0, 0, 0, 1300); sk.addColorStop(0, "#6aa8d8"); sk.addColorStop(1, "#f6d8a0"); g.fillStyle = sk; g.fillRect(0, 0, 1080, 1920);
  k.brillo(g, 820, 420, 300, "255,240,200", 0.8); g.fillStyle = "#fff4d0"; g.beginPath(); g.arc(820, 420, 90, 0, Math.PI * 2); g.fill();
  p.zoomEn(g, 540, 1500, mz(1.12, 1.0, su(u(t))), () => {
    p.piramide(g, 380, 1250, 0.9); p.piramide(g, 760, 1260, 0.6); p.piramide(g, 960, 1265, 0.4);
    g.fillStyle = "#e8c488"; g.fillRect(-200, 1250, 1480, 900);
    g.fillStyle = "#5a9ac0"; g.beginPath(); g.moveTo(-200, 1330); g.quadraticCurveTo(540, 1290, 1280, 1340); g.lineTo(1280, 1400); g.quadraticCurveTo(540, 1350, -200, 1400); g.fill();
    p.palmera(g, t, 170, 1840, 1.3); p.palmera(g, t, 950, 1780, 1.0);
    p.fig(g, t, p.JOSE, 420, 1840, 0.95, { postura: "sentada", silla: false, cara: "sonrie", pose: "manos al pecho", giro: 0.25 });
    p.fig(g, t, p.MARIA, 660, 1840, 0.9, { postura: "sentada", silla: false, cara: "paz", pose: "sostiene", bebe: { cara: "sonrie" }, giro: -0.25 });
  });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
