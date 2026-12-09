import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const calido = (g) => { const bg = g.createRadialGradient(540, 900, 0, 540, 900, 1400); bg.addColorStop(0, "#5a3420"); bg.addColorStop(1, "#140c08"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «Señor, te pido por mi familia y por todas las personas que amo.» Barrido vertical al contraluz: la familia de la mano
// en la colina al atardecer; en «familia» los envuelve la luz; en «personas» aparecen los amigos a los lados y suben
// corazones de luz.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "barrido-v";
const T0 = f(4).inicio, Tfam = f(4).t("familia"), Tper = f(4).t("personas"), Tamo = f(4).t("amo"), Tfin = f(5).inicio;
const P = (s, br) => k.conVida(k.postura("de pie", null, 0, { brazoA: br[0], codoA: 0.1, brazoB: br[1], codoB: -0.1 }), 0, s);
export function dibuja(g, t) {
  const c = { x: 540, y: mz(1180, 1260, su(tr(t, T0, Tfin))), z: mz(1.25, 1.0, su(tr(t, T0, Tfin))) };
  p.atardecer(g, t, c);
  const am = su(tr(t, Tper - 0.2, Tamo));
  p.conCam(g, c, (g) => {
    k.luzCalida(g, 540, 1350, 800, 0.8 * su(tr(t, Tfam - 0.2, Tfam + 0.5)));
    p.siluetas(g, t, [[-60, 0.78, P(4, [0.3, -0.3])], [1110, 0.8, P(5, [0.3, -0.3])], [80, 0.5, P(6, [0.3, -0.2])], [980, 0.72, P(7, [0.3, -0.3])]], am * 0.85);
    p.siluetas(g, t, [[300, 0.86, P(1, [0.45, -0.3])], [470, 0.8, P(2, [0.5, -0.55])], [610, 0.52, P(3, [0.6, -0.6])], [740, 0.6, P(8, [0.3, -0.6])]]);
    for (let i = 0; i < 8; i++) { const u = tr(t, Tfam + i * 0.2, Tfam + i * 0.2 + 1.8); p.corazonLuz(g, 140 + i * 110 + Math.sin(t * 2 + i) * 20, 1500 - u * 700, 26 + (i % 3) * 8, Math.sin(Math.PI * u)); }
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.6, bokeh: 0.4 });
}
