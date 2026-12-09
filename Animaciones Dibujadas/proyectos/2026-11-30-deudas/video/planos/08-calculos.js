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
// «…haciendo cálculos, buscando soluciones» Barrido a la mesa de la cocina de madrugada: teclea la calculadora y apunta
// números con la lámpara encendida.
export const desde = (vv) => vv.frase(4).t("haciendo");
export const entrada = "barrido";
const T0 = f(4).t("haciendo"), Tfin = f(4).t("y");
export function dibuja(g, t) {
  p.oscuro(g, "#1c1a24", "#06060a");
  zoomEn(g, 540, 1250, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    lampara(g);
    p.elCara(g, t, 460, 1030, 1.35, { postura: "sentada", silla: false, cara: { triste: 0.4, baja: 0.7, enojo: 0.2 }, pose: { izq: [-60 + Math.sin(t * 10) * 10, 200], der: [80, 200] }, semilla: 10 });
    mesa(g);
    p.calculadora(g, t, 300, 1330, 0.55, 1);
    g.fillStyle = "#f6efe0"; g.save(); g.translate(600, 1390); g.rotate(-0.08); g.fillRect(-140, -20, 280, 22); g.restore();
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
