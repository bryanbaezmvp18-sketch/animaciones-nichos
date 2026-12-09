import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const CEL = { izq: [-40, 150], der: [40, 150] };
// «…y eso no significa que unas valgan menos que otras.» Barrido: ella se arrodilla junto al botón que aún no abre; el
// botón brilla y ella sonríe.
export const desde = (vv) => vv.frase(6).t("y");
export const entrada = "barrido";
const T0 = f(6).t("y"), Tval = f(6).t("valgan"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  const c = { x: 760, y: mz(1320, 1360, su(tr(t, T0, Tfin))), z: mz(1.25, 1.4, su(tr(t, T0, Tfin))) };
  const luz = su(tr(t, Tval - 0.3, Tval + 0.5));
  p.jardin(g, t, c, 1, 4, 0.4 + 0.6 * luz);
  p.conCam(g, c, (g) => k.figura(g, 610, 1700, { ...p.ELLA, postura: "arrodillada", cara: k.expresion("sonrie", "feliz", luz), pose: "manos al pecho", giro: 0.5, t, esc: 0.7, luz, semilla: 7 }));
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5, bokeh: 0.3 });
}
