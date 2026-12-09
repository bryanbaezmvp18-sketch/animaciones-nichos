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
const CEL = { izq: [-40, 150], der: [40, 150] };
// «A veces vivimos tan ocupados con nuestros problemas,» Barrido a su escritorio: papeles por todas partes y el celular
// que no para; ella, cansada, con la mano en la frente.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "barrido";
const T0 = f(3).inicio, Tocu = f(3).t("ocupados"), Tfin = f(3).t("trabajo");
function escritorio(g, t) {
  g.fillStyle = "#4a2e1e"; g.fillRect(-100, 1400, 1280, 40); g.fillStyle = "#2a1a10"; g.fillRect(-100, 1440, 1280, 600);
  g.fillStyle = "#2a1c14"; g.fillRect(860, 1180, 14, 220); g.fillStyle = "#e8c48a"; g.beginPath(); g.moveTo(790, 1180); g.lineTo(930, 1180); g.lineTo(890, 1100); g.lineTo(830, 1100); g.closePath(); g.fill();
  const az = k.azar(8); for (let i = 0; i < 9; i++) { g.save(); g.translate(120 + az() * 840, 1390 - az() * 20); g.rotate((az() - 0.5) * 0.5); g.fillStyle = "#efe6d6"; g.fillRect(-60, -6, 120, 10); g.restore(); }
}
export { escritorio };
export function dibuja(g, t) {
  p.oscuro(g, "#2a1c14", "#0a0605");
  k.luzCalida(g, 860, 1180, 700, 0.9);
  zoomEn(g, 540, 1250, mz(1.0, 1.1, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tocu, 0.04), () => {
    p.ella(g, t, 520, 1030, 1.35, { postura: "sentada", silla: false, cara: "cansada", pose: { izq: [-60, 200], der: [36, -112] }, semilla: 5 });
    escritorio(g, t);
    const vib = Math.sin(t * 60) * 4 * (Math.floor(t * 2) % 2);
    p.celularPeq(g, 300 + vib, 1360, 0.8, 1);
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
