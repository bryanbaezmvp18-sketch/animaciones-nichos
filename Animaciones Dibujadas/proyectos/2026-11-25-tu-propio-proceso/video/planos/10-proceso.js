import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const CEL = { izq: [-40, 150], der: [40, 150] };
// «Simplemente estás viviendo tu propio proceso.» Zoom al primer plano: tiene un capullo entre las manos; en «proceso» se
// abre y sale una mariposa de luz.
export const desde = (vv) => vv.frase(5).t("simplemente");
export const entrada = "zoom";
const T0 = f(5).t("simplemente"), Tpro = f(5).t("proceso"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#3a2418", "#0e0806");
  const ab = tr(t, Tpro - 0.5, Tpro + 0.6);
  k.luzCalida(g, 540, 1200, 900, 0.4 + 0.5 * su(ab));
  zoomEn(g, 540, 1100, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const s = p.ella(g, t, 540, 860, 2.0, { cara: k.expresion("esperanza", "feliz", su(tr(t, Tpro, Tfin))), pose: { izq: [-50, 180], der: [50, 180] }, luz: su(ab), semilla: 6 });
    p.capullo(g, t, (s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2 - 110 - su(tr(t, Tpro + 0.3, Tfin + 0.5)) * 300, 1.1, ab);
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
