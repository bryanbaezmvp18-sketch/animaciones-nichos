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
// «Recuerda… Aunque todos se alejen, Dios nunca dejará de amarte. Amén.» Zoom: desde arriba, la plaza; ella en el
// centro; en «alejen» los últimos se van; en «Dios» la luz dibuja un corazón enorme a su alrededor. «AMÉN».
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "zoom";
const T0 = f(9).inicio, Tale = f(10).t("alejen"), Tdios = f(10).t("dios"), Tama = f(10).t("amarte"), Tamen = f(11).t("amen"), FIN = v.duracion;
const cam = (t) => ({ x: 0, y: 40, z: mz(1.4, 0.8, su(tr(t, T0, Tama))), rot: 0.3 - 0.3 * su(tr(t, T0, Tama)) });
const corazonEn = (u) => { const a = u * Math.PI * 2; return [16 * Math.sin(a) ** 3 * 24, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 24 + 40]; };
export function dibuja(g, t) {
  const c = cam(t);
  camArriba(g, c);
  p.plaza(g, t, 0.8);
  for (let i = 0; i < 4; i++) { const a = i * 1.6 + 0.4, va = Math.max(0, t - Tale + 0.6 + i * 0.1), r = 260 + va * 420; p.arriba(g, Math.cos(a) * r, Math.sin(a) * r, 1, a - Math.PI / 2, { color: p.OTROS[i + 2], fase: va * 9, al: 1 - su(tr(r, 700, 1000)) }); }
  const dib = su(tr(t, Tdios - 0.1, Tama + 0.2));
  if (dib > 0) {
    g.save(); g.globalCompositeOperation = "lighter";
    const N = 140;
    for (let i = 0; i < N * dib; i++) { const [x, y] = corazonEn(i / N); g.fillStyle = `rgba(255,214,150,${0.8})`; g.beginPath(); g.arc(x, y, 6 + 3 * Math.sin(t * 4 + i), 0, Math.PI * 2); g.fill(); }
    g.restore();
    k.luzCalida(g, 0, 40, 700, 0.8 * dib);
  }
  p.arriba(g, 0, 0, 1.05, 0, { color: k.CINE.rojo });
  g.restore();
  k.palabraAnimada(g, "AMÉN", 540, 1600, t, Tamen - 0.02, { tam: 170 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
