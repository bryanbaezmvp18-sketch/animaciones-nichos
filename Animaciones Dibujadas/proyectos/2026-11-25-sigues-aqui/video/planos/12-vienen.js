import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as mi from "../miedo.js";
import * as pu from "../puerta.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
// «…y puedes confiar en Él para los que vienen.» Barrido vertical al camino del amanecer: camina tranquila y una figura
// de luz camina a su lado.
export const desde = (vv) => vv.frase(6).t("y");
export const entrada = "barrido-v";
const T0 = f(6).t("y"), Tcon = f(6).t("confiar"), Tfin = f(7).inicio;
const xEn = (t) => mz(-80, 380, tr(t, T0, Tfin));
export function dibuja(g, t) {
  const x = xEn(t), c = { x: x + 120, y: pu.yCamino(x) - 300, z: 1.0 };
  pu.camino(g, t, c, 1, (g) => {
    const P = k.andando((t - T0) * 6.5);
    const luz = su(tr(t, Tcon - 0.4, Tcon + 0.4));
    g.save(); g.translate(0, pu.yCamino(x + 170) - ca.SUELO); ca.figuraLuz(g, t, x + 170, k.andando((t - T0) * 6.5 + 0.5), luz, 0.9); g.restore();
    k.persona(g, x, pu.yCamino(x) - k.alturaCadera(P) * 0.8, P, { esc: 0.8, t });
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55 });
}
