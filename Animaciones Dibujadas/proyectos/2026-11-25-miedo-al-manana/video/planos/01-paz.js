import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const noche = (g, t, c, o = {}) => p.conCam(g, c, (g) => m.cuarto(g, t, o));
const oscuro = (g, a = "#1a1210", b = "#070505") => { const bg = g.createRadialGradient(540, 1000, 0, 540, 1000, 1300); bg.addColorStop(0, a); bg.addColorStop(1, b); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «¿Y si te dijera que estás perdiendo la paz por un mañana…» Fotograma 0: de noche en su cuarto, ella mira al frente
// preocupada; el reloj de la pared avanza; en «paz» la cámara golpea y la cara se entristece.
export const desde = 0;
const Tpaz = f(1).t("paz"), Tfin = f(1).t("manana");
export function dibuja(g, t) {
  const z = mz(1.0, 1.12, su(tr(t, 0, Tfin))) * k.golpeZoom(t, Tpaz, 0.05);
  noche(g, t, { x: 640, y: 980, z });
  g.save(); g.translate(540, 960); g.scale(z, z); g.translate(-540, -960);
  p.ella(g, t, 470, 930, 2.6, { cara: k.expresion("preocupada", "triste", su(tr(t, Tpaz - 0.2, Tpaz + 0.5))), giro: 0.2, semilla: 2 });
  g.restore();
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.4 });
}
