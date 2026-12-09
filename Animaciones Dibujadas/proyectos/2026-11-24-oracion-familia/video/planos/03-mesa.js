import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const calido = (g) => { const bg = g.createRadialGradient(540, 900, 0, 540, 900, 1400); bg.addColorStop(0, "#5a3420"); bg.addColorStop(1, "#140c08"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «A veces olvidamos lo valioso que es tenerlos a nuestro lado…» Barrido a la mirada propia: la cena vista desde tu
// silla (tus manos y tu plato abajo); la familia se ríe; en «valioso» la cámara se acerca y la luz se calienta.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "barrido";
const T0 = f(2).inicio, Tval = f(2).t("valioso"), Tlad = f(2).t("lado"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  const c = m.conGolpe({ x: 540, y: mz(1180, 1260, su(tr(t, T0, Tfin))), z: mz(0.92, 1.08, su(tr(t, T0, Tfin))) }, k.golpeZoom(t, Tval, 0.05));
  p.mesa(g, t, c, { risa: su(tr(t, Tval - 0.3, Tval + 0.3)), luz: su(tr(t, Tlad - 0.3, Tfin)) });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5, bokeh: 0.6 });
}
