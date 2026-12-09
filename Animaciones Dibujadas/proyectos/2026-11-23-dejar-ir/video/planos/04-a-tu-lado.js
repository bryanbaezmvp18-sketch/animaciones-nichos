import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as pu from "../puerta.js";
import * as co from "../corazon.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «…que imaginabas a tu lado para siempre.» Barrido a un camino al amanecer: los dos caminando lado a lado; en
// «siempre» él se deshace en chispas de luz.
export const desde = "imaginabas";
export const entrada = "barrido";
const T0 = f(2).t("imaginabas"), Tsie = f(2).t("siempre"), Tfin = f(3).inicio;
const xEn = (t) => mz(-700, -200, tr(t, T0 - 0.3, Tfin));
const cam = (t) => { const x = xEn(t); return { x: x + 60, y: pu.yCamino(x) - 300, z: 0.95 }; };
export function dibuja(g, t) {
  const c = cam(t), x = xEn(t), se = su(tr(t, Tsie, Tsie + 0.5));
  pu.camino(g, t, c, 0.85, (g) => {
    const P = k.andando((t - T0) * 6.5), y = (xx) => pu.yCamino(xx) - k.alturaCadera(P) * 0.8;
    if (se < 1) {
      g.save(); g.globalAlpha = 1 - se; k.persona(g, x + 130, y(x + 130), k.andando((t - T0) * 6.5 + 0.6), { esc: 0.8, t, ropa: p.EL, triste: 0 }); g.restore();
      if (se > 0) { const az = k.azar(6); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,214,150,${(1 - se) * az()})`; g.fillRect(x + 130 + (az() - 0.5) * 120, y(x + 130) - az() * 300 - se * 200 * az(), 5, 5); } }
    }
    k.persona(g, x, y(x), P, { esc: 0.8, t, triste: se });
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
