import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../navidad.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Solo un niño recién nacido, envuelto en pañales,» Barrido hacia abajo: el Niño de muy cerca, dormido en sus pañales; la mano de María lo acaricia.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido-abajo";
const T0 = f(7).inicio, Tfin = f(7).t("y");
export function dibuja(g, t) {
  p.oscuro(g, "#5a4030", "#1a0e08");
  k.luzCalida(g, 540, 1100, 900, 0.8);
  g.fillStyle = "#c8a050"; g.beginPath(); g.ellipse(540, 1500, 700, 260, 0, 0, Math.PI * 2); g.fill();
  const az = k.azar(2); g.strokeStyle = "#e8c070"; g.lineWidth = 5; for (let i = 0; i < 40; i++) { const x = 100 + az() * 880, y = 1300 + az() * 350; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (az() - 0.5) * 120, y + 30); g.stroke(); }
  p.zoomEn(g, 540, 1200, mz(1.0, 1.08, u(t)), () => k.bebe(g, t, 560, 1220, 4.0, { cara: "paz", manta: "#f6eee0" }));
  k.brillo(g, 560, 1150, 500, "255,240,200", 0.35 + 0.15 * Math.sin(t * 2));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
