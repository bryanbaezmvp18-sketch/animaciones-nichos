import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const noche = (g) => p.oscuro(g, "#1c1a2a", "#05050a");
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «…y que, por más que lo intento, nada parece cambiar.» Barrido: en la misma silla, los días y las noches pasan deprisa por
// la ventana y todo sigue igual.
export const desde = (vv) => vv.frase(6).t("y");
export const entrada = "barrido";
const T0 = f(6).t("y"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  const dia = 0.5 + 0.5 * Math.sin((t - T0) * 9);
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, k.mezColor("#141428", "#5a4a3a", dia)); bg.addColorStop(1, "#0a0808"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = k.mezColor("#0e1424", "#9ad0f0", dia); g.fillRect(620, 520, 340, 440); g.strokeStyle = "#3a2a30"; g.lineWidth = 18; g.strokeRect(620, 520, 340, 440);
  g.fillStyle = k.mezColor("#f2ecd8", "#fff4c8", dia); g.beginPath(); g.arc(700 + ((t - T0) * 600) % 300, 600, 40, 0, Math.PI * 2); g.fill();
  zoomEn(g, 540, 1300, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => {
    g.fillStyle = "#5a3a24"; g.fillRect(380, 1250, 300, 30);
    p.el(g, t, 520, 1760, 1.15, { postura: "sentada", silla: false, cara: "cansada", pose: { izq: [-60, 230], der: [60, 230] }, inclina: 0.1, semilla: 10 });
  });
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.4 });
}
