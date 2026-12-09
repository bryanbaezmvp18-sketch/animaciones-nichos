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
// «…abre caminos honestos» Barrido al camino del amanecer: camina por un sendero que se ilumina delante de él.
export const desde = (vv) => vv.frase(7).t("abre");
export const entrada = "barrido";
const T0 = f(7).t("abre"), Tfin = f(7).t("y");
const xEn = (t) => mz(-40, 200, tr(t, T0, Tfin));
export function dibuja(g, t) {
  const x = xEn(t), c = { x: x + 120, y: pu.yCamino(x) - 300, z: 1.05 };
  pu.camino(g, t, c, 1, (g) => {
    for (let i = 0; i < 5; i++) { const ex = x + 120 + i * 110, a = su(tr(t, T0 + i * 0.15, T0 + i * 0.15 + 0.3)); g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,214,150,${0.6 * a})`; g.beginPath(); g.ellipse(ex, pu.yCamino(ex) - 6, 46, 10, -0.07, 0, Math.PI * 2); g.fill(); g.restore(); }
    const P = k.andando((t - T0) * 6.5); k.persona(g, x, pu.yCamino(x) - k.alturaCadera(P) * 0.8, P, { esc: 0.8, t });
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55 });
}
