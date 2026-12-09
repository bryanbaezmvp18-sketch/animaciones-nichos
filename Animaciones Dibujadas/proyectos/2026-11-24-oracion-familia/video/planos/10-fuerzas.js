import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const calido = (g) => { const bg = g.createRadialGradient(540, 900, 0, 540, 900, 1400); bg.addColorStop(0, "#5a3420"); bg.addColorStop(1, "#140c08"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «…y fuerzas para superar sus dificultades.» Barrido a la cuesta al atardecer: el hijo cayó de rodillas; papá le da
// la mano y en «superar» lo levanta.
export const desde = (vv) => vv.frase(6).t("fuerzas");
export const entrada = "barrido";
const T0 = f(6).t("fuerzas"), Tsup = f(6).t("superar"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  const c = m.conGolpe({ x: 600, y: mz(1180, 1140, su(tr(t, T0, Tfin))), z: mz(1.2, 1.3, su(tr(t, T0, Tfin))) }, k.golpeZoom(t, Tsup + 0.4, 0.04));
  p.subida(g, t, c, tr(t, Tsup - 0.1, Tsup + 0.9));
  k.palabraAnimada(g, "FUERZAS", 540, 720, t, T0 + 0.05, { tam: 110 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
