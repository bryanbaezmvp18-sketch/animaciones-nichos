import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../noche.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «Que esta noche mi almohada no se llene de preocupaciones, sino de tranquilidad y esperanza.» Fundido: la almohada de cerca; nubecitas oscuras quieren caer sobre ella… en «sino» se deshacen en estrellitas doradas que se posan en la almohada.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "fundido";
const T0 = f(9).inicio, Tfin = f(10).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#262b4a", "#0a0b16");
  p.titilan(g, t, { n: 20, y0: 0, y1: 700, al: 0.6 });
  g.fillStyle = "#3a4a76"; g.fillRect(-100, 1350, 1280, 600);
  p.zoomEn(g, 540, 1250, mz(1.0, 1.08, u(t)), () => p.almohada(g, 540, 1300, 0.85));
  const vienen = su(tr(t, f(9).t("llene") - 0.3, f(9).t("preocupaciones") + 0.3)), sino = su(tr(t, f(9).t("sino") - 0.1, f(9).t("sino") + 0.6));
  const az = k.azar(4);
  for (let i = 0; i < 6; i++) {
    const x = 240 + i * 120 + az() * 40, y = mz(560, 1000 + az() * 100, vienen) + Math.sin(t * 2 + i) * 15, al = vienen * (1 - sino);
    if (al > 0.003) { g.save(); g.globalAlpha = al; g.fillStyle = "#6a6280"; for (const [ox, oy, rr] of [[-40, 10, 42], [0, -18, 54], [42, 8, 40], [0, 22, 40]]) { g.beginPath(); g.arc(x + ox, y + oy, rr, 0, Math.PI * 2); g.fill(); } g.fillStyle = "#4a4460"; g.beginPath(); g.ellipse(x, y + 30, 70, 22, 0, 0, Math.PI * 2); g.fill(); g.restore(); }
    const sy = mz(y, 1110 + (i % 2) * 30, sino); k.brillo(g, x, sy, 70, "255,214,150", sino); if (sino > 0.05) { g.save(); g.globalAlpha = sino; g.fillStyle = "#ffc65a"; g.beginPath(); for (let j = 0; j < 10; j++) { const a = -Math.PI / 2 + j * Math.PI / 5, rr = j % 2 ? 12 : 30; g.lineTo(x + Math.cos(a) * rr, sy + Math.sin(a) * rr); } g.fill(); g.restore(); }
  }
  k.luzCalida(g, 540, 1200, 700, 0.6 * su(tr(t, f(9).t("tranquilidad"), f(9).t("esperanza") + 0.3)));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
