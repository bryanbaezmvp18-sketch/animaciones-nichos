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
const mesa = (g) => { g.fillStyle = "#4a2e1e"; g.fillRect(-100, 1400, 1280, 40); g.fillStyle = "#2a1a10"; g.fillRect(-100, 1440, 1280, 600); };
const lampara = (g) => { g.fillStyle = "#2a1c14"; g.fillRect(860, 1180, 14, 220); g.fillStyle = "#e8c48a"; g.beginPath(); g.moveTo(790, 1180); g.lineTo(930, 1180); g.lineTo(890, 1100); g.lineTo(830, 1100); g.closePath(); g.fill(); k.luzCalida(g, 860, 1180, 700, 0.9); };
// «Sabes cuántas noches he perdido el sueño» Barrido: de noche, sentado en la cama sin poder dormir; el reloj avanza.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "barrido";
const T0 = f(4).inicio, Tfin = f(4).t("haciendo");
export function dibuja(g, t) {
  zoomEn(g, 540, 1250, mz(1.0, 1.12, su(tr(t, T0, Tfin))), () => {
    p.camaNoche(g, t, 0.35);
    p.reloj(g, 36 + (t - T0) * 6, 250, 640, 80, 1);
    p.elCara(g, t, 460, 1170, 1.15, { postura: "sentada", silla: false, cara: { triste: 0.6, cierra: 0.15, alza: 0.4 }, pose: { izq: [-60, 230], der: [60, 230] }, semilla: 9 });
  });
  g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = "rgba(120,140,200,0.3)"; g.fillRect(0, 0, 1080, 1920); g.restore();
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.4 });
}
