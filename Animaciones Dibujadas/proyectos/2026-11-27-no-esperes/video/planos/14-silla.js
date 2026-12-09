import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const CEL = { izq: [-40, 150], der: [40, 150] };
// «No esperes a que una silla esté vacía para valorar a quien hoy se sienta en ella.» Barrido al comedor: su mamá sentada a
// la mesa; en «vacía» la silla parpadea vacía… y en «hoy» mamá vuelve, con luz, sonriendo.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido";
const T0 = f(7).inicio, Tvac = f(7).t("vacia"), Thoy = f(7).t("hoy"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  const c = { x: 540, y: 1250, z: mz(1.1, 1.25, su(tr(t, T0, Tfin))) };
  const va = su(tr(t, Tvac - 0.2, Tvac + 0.2)) * (1 - su(tr(t, Thoy - 0.4, Thoy)));
  const luz = su(tr(t, Thoy - 0.2, Thoy + 0.4));
  p.comedor(g, t, c, (g) => { g.save(); g.globalAlpha = 1 - va; p.quien(g, t, p.MAMA, 540, 1700, 1.0, { postura: "sentada", silla: false, cara: k.expresion("sonrie", "feliz", luz), pose: { izq: [-90, 230], der: [90, 230] }, luz, semilla: 10 }); g.restore(); });
  if (va > 0) { g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = `rgba(120,130,170,${0.5 * va})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5, bokeh: 0.5 });
}
