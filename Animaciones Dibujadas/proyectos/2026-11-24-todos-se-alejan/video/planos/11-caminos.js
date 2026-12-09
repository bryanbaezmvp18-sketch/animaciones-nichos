import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as co from "../corazon.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// una cámara cenital (con giro): { x, y, z, rot }
const camArriba = (g, c) => { g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920); g.save(); g.translate(540, 960); g.rotate(c.rot || 0); g.scale(c.z, c.z); g.translate(-c.x, -c.y); };
// «Quizás esta etapa no sea para perder personas,» Barrido: desde arriba, un cruce de caminos de tierra; ella en el
// centro, y cada persona se va por su camino.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "barrido";
const T0 = f(8).inicio, Tper = f(8).t("perder"), Tfin = f(8).t("sino");
const CAM = [0.4, 1.9, 3.3, 4.6, 5.6];
const cam = (t) => ({ x: 0, y: 0, z: mz(1.3, 0.85, su(tr(t, T0, Tfin))), rot: -0.2 + 0.1 * (t - T0) });
export function dibuja(g, t) {
  const c = cam(t);
  camArriba(g, c);
  g.fillStyle = "#14160f"; g.fillRect(-2500, -2500, 5000, 5000);
  g.strokeStyle = "#5a4630"; g.lineWidth = 110; g.lineCap = "round";
  for (const a of CAM) { g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 2000, Math.sin(a) * 2000); g.stroke(); }
  k.luzCalida(g, 0, 0, 700, 0.8);
  CAM.forEach((a, i) => {
    const va = Math.max(0, t - T0 - 0.2 - i * 0.12), r = 120 + va * 360;
    p.arriba(g, Math.cos(a) * r, Math.sin(a) * r, 1, a - Math.PI / 2, { color: p.OTROS[i], fase: va * 9, al: 1 - su(tr(r, 800, 1200)) });
  });
  p.arriba(g, 0, 0, 1.05, 0, { color: k.CINE.rojo });
  g.restore();
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
