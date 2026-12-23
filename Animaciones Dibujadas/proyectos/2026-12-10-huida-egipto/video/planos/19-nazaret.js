import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…estableciéndose finalmente en Nazaret.» Zoom: amanece en Nazaret; frente a su casita, José trabaja la madera, María sonríe y el Niño Jesús, ya más grande, juega cerca.
export const desde = (vv) => vv.frase(13).t("estableciendose");
export const entrada = "zoom";
const T0 = f(13).t("estableciendose"), Tfin = f(14).inicio;
export function dibuja(g, t) {
  const sk = g.createLinearGradient(0, 0, 0, 1400); sk.addColorStop(0, "#f2b47a"); sk.addColorStop(1, "#ffe6b0"); g.fillStyle = sk; g.fillRect(0, 0, 1080, 1920);
  k.brillo(g, 200, 700, 400, "255,230,170", 0.8);
  g.fillStyle = "#c8a46a"; g.beginPath(); g.moveTo(0, 1100); g.quadraticCurveTo(540, 1000, 1080, 1120); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.fill();
  p.zoomEn(g, 540, 1500, mz(1.0, 1.1, u(t)), () => {
    p.casaNazaret(g, t, 420, 1500, 1.0, 0.6);
    g.fillStyle = "#a8844a"; g.fillRect(-200, 1500, 1480, 500);
    const sierra = Math.sin(t * 8) * 30;
    p.fig(g, t, p.JOSE, 860, 1800, 0.85, { cara: "sonrie", pose: { izq: [-60, 150 + sierra], der: [90, 150 + sierra] }, giro: -0.4 });
    g.fillStyle = "#c89a5a"; g.fillRect(700, 1660, 300, 26);
    p.fig(g, t, p.MARIA, 260, 1820, 0.85, { cara: "feliz", pose: "manos al pecho", giro: 0.35 });
    p.fig(g, t, p.NINO_JESUS, 520 + Math.sin(t * 2) * 30, 1840, 0.8, { cara: "ríe", pose: "brazos abiertos", paso: t * 4 });
  });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
