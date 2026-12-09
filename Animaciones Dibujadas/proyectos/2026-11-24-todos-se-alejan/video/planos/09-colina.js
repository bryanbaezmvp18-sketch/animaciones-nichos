import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as co from "../corazon.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// una cámara cenital (con giro): { x, y, z, rot }
const camArriba = (g, c) => { g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920); g.save(); g.translate(540, 960); g.rotate(c.rot || 0); g.scale(c.z, c.z); g.translate(-c.x, -c.y); };
// «…puedes encontrar un momento para acercarte más a Él.» Zoom: desde abajo, sube una colina hacia una luz cálida que
// crece en «Él».
export const desde = "puedes";
export const entrada = "zoom";
const T0 = f(6).t("puedes"), Tace = f(6).t("acercarte"), Tel = f(6).t("el"), Tfin = f(7).inicio;
const xEn = (t) => mz(200, 820, tr(t, T0, Tfin));
const cam = (t) => { const x = xEn(t); return { x: x + 120, y: p.cuesta(x) - 380, z: 1.0 }; };
export function dibuja(g, t) {
  const c = cam(t), x = xEn(t), luz = su(tr(t, Tace - 0.2, Tel + 0.3));
  p.colina(g, t, c, luz, (g) => {
    const P = k.andando((t - T0) * 6.5), y = p.cuesta(x) - k.alturaCadera(P) * 0.85;
    k.persona(g, x, y, P, { esc: 0.85, t, triste: 0.6 * (1 - luz) });
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55 });
}
