import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const calido = (g) => { const bg = g.createRadialGradient(540, 900, 0, 540, 900, 1400); bg.addColorStop(0, "#5a3420"); bg.addColorStop(1, "#140c08"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «…Señor, te pido que tú los acompañes. Amén.» Destello al contraluz: la familia camina hacia el sol; en «acompañes»
// una figura de luz camina a su lado. «AMÉN».
export const desde = (vv) => vv.frase(8).t("senor");
export const entrada = "destello";
const T0 = f(8).t("senor"), Tacm = f(8).t("acompanes"), Tamen = f(9).inicio, Tfin = f(10).inicio;
const xEn = (t) => mz(120, 420, tr(t, T0, Tfin));
export function dibuja(g, t) {
  const c = { x: 540, y: mz(1260, 1300, su(tr(t, T0, Tfin))), z: mz(1.05, 1.2, su(tr(t, T0, Tfin))) };
  p.atardecer(g, t, c);
  const x = xEn(t), fa = (t - T0) * 5.6, luz = su(tr(t, Tacm - 0.6, Tacm + 0.4));
  p.conCam(g, c, (g) => {
    ca.figuraLuz(g, t, x + 400, k.andando(fa + 0.6), luz, 1.0);
    p.siluetas(g, t, [[x, 0.85, k.andando(fa)], [x + 160, 0.78, k.andando(fa + 1.4)], [x + 270, 0.5, k.andando(fa * 1.2 + 2.3)]]);
  });
  k.palabraAnimada(g, "AMÉN", 540, 600, t, Tamen - 0.02, { tam: 170 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.6, bokeh: 0.4, velo: su(tr(t, Tamen - 0.3, Tamen)) });
}
