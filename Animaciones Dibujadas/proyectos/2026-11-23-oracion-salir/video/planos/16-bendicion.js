import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import { puerta } from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Señor, que nunca me falte tu presencia, tu paz y tu bendición.» Destello: de noche, la familia junta bajo la
// lámpara; en «presencia» una luz cálida los envuelve; en «bendición» caen chispas doradas.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "destello";
const T0 = f(9).inicio, Tpre = f(9).t("presencia"), Tpaz = f(9).t("paz"), Tben = f(9).t("bendicion"), Tfin = f(10).inicio;
const cam = (t) => ({ x: 540, y: mz(1180, 1140, su(tr(t, T0, Tfin))), z: mz(0.95, 1.05, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t), luz = su(tr(t, Tpre - 0.2, Tpre + 0.6)), oro = tr(t, Tben - 0.2, Tfin);
  p.escenaComedor(g, t, c, { gente: [
    { P: k.postura("de pie", null, 0, { brazoA: -0.5, codoA: -0.3 }), x: 330, ropa: p.PAREJA, triste: 0, ojos: su(tr(t, Tpaz - 0.2, Tpaz + 0.2)) },
    { P: k.postura("de pie", null, 0, { brazoA: 0.4, codoA: 0.6 }), x: 520, triste: 0, ojos: su(tr(t, Tpaz - 0.2, Tpaz + 0.2)) },
    { P: k.postura("de pie", "mira arriba", 0.5), x: 700, esc: 0.62, mira: -1, ropa: p.HIJO, triste: 0 },
  ], extra(g) {
    k.luzCalida(g, 520, 1050, 900, 0.9 * luz);
    if (oro > 0) { const az = k.azar(8); g.save(); g.globalCompositeOperation = "lighter"; for (let i = 0; i < 90; i++) { const x = 100 + az() * 880, y0 = 300 + az() * 300, y = y0 + ((t - Tben) * (120 + az() * 160)) % 1200; g.fillStyle = `rgba(255,214,120,${oro * (0.4 + 0.5 * az())})`; g.fillRect(x + Math.sin(t * 2 + i) * 12, y, 5, 5); } g.restore(); }
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 + 0.2 * luz });
}
