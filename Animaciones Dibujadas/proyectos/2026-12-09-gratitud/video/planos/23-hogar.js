import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Que Dios bendiga tu hogar, ilumine tus caminos» Zoom: de tarde, la casita; luces se encienden una a una a lo largo del camino que llega a su puerta.
export const desde = (vv) => vv.frase(14).inicio;
export const entrada = "zoom";
const T0 = f(14).inicio, Tfin = f(14).t("y");
export function dibuja(g, t) {
  p.oscuro(g, "#f0a060", "#3a2040");
  k.brillo(g, 540, 600, 900, "255,214,150", 0.6);
  p.zoomEn(g, 540, 1300, mz(1.0, 1.1, u(t)), () => {
    g.fillStyle = "#4a3040"; g.beginPath(); g.moveTo(0, 1250); g.quadraticCurveTo(540, 1150, 1080, 1250); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.fill();
    g.fillStyle = "#c8a070"; g.beginPath(); g.moveTo(470, 1220); g.lineTo(610, 1220); g.lineTo(900, 1920); g.lineTo(180, 1920); g.closePath(); g.fill();
    p.casita(g, 540, 1230, 1.5, ap(t, f(14).t("bendiga"), f(14).t("hogar")));
    const c = tr(t, f(14).t("ilumine") - 0.2, f(14).t("caminos") + 0.4);
    for (let i = 0; i < 6; i++) { const a = ap(c, i / 6, i / 6 + 0.25), y = 1880 - i * 115, w = mz(380, 90, i / 6), x = 540 + (i % 2 ? 1 : -1) * w, h = 120 * (1 - i * 0.1);
      g.fillStyle = "#2a1e1a"; g.fillRect(x - 5, y - h, 10, h); k.brillo(g, x, y - h - 10, 140 - i * 15, "255,214,150", a); k.brillo(g, x, y - h - 10, 30, "255,250,230", a); }
  });
  k.rayosLuz(g, t, 540, -100, 0, 600, 1300, 0.5 * ap(t, f(14).t("bendiga"), f(14).t("hogar")));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
