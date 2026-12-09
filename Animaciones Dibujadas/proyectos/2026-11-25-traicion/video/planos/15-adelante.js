import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const sepia = (g, a = 0.5) => { g.save(); g.globalCompositeOperation = "color"; g.fillStyle = `rgba(170,120,60,${a})`; g.fillRect(0, 0, 1080, 1920); g.restore(); };
// «…y sigue adelante.» Barrido al camino del amanecer: camina con paso firme.
export const desde = (vv) => vv.frase(10).t("sigue");
export const entrada = "barrido";
const T0 = f(10).t("sigue"), Tfin = f(11).inicio;
const xEn = (t) => mz(-60, 260, tr(t, T0, Tfin));
export function dibuja(g, t) {
  const x = xEn(t), c = { x: x + 120, y: pu.yCamino(x) - 300, z: 1.05 };
  pu.camino(g, t, c, 1, (g) => { const P = k.andando((t - T0) * 7); k.persona(g, x, pu.yCamino(x) - k.alturaCadera(P) * 0.8, P, { esc: 0.8, t }); });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
