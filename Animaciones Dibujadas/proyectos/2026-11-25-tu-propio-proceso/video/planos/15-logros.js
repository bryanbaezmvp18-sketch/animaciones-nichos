import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const CEL = { izq: [-40, 150], der: [40, 150] };
// «…y comienza a valorar tus pequeños logros.» Zoom: a su alrededor se encienden estrellitas doradas con sus pequeños
// logros (un libro, una planta, un corazón, una llave, el café, una tarea hecha); ella sonríe feliz.
export const desde = (vv) => vv.frase(8).t("comienza");
export const entrada = "zoom";
const T0 = f(8).t("comienza"), Tval = f(8).t("valorar"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#3a2418", "#0e0806");
  const u = su(tr(t, Tval - 0.2, Tfin));
  k.luzCalida(g, 540, 1100, 900, 0.4 + 0.4 * u);
  const s = p.ella(g, t, 540, 1150, 1.6, { cara: k.expresion("sonrie", "feliz", u), pose: k.poseFrente("abajo", "manos al pecho", su(tr(t, T0, Tval))), luz: u, semilla: 10 });
  p.logros(g, t, s.cabeza[0], s.cabeza[1] + 60, tr(t, Tval - 0.3, Tfin));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
