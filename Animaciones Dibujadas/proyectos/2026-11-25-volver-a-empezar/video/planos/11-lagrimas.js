import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
// «…ni cuántas lágrimas hayas derramado en silencio.» Zoom al primer plano: llora en silencio; sus lágrimas caen en una
// botella de luz que sostiene una mano de luz, y se va llenando.
export const desde = (vv) => vv.frase(6).t("ni");
export const entrada = "zoom";
const T0 = f(6).t("ni"), Tlag = f(6).t("lagrimas"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#1c2030", "#06060c");
  zoomEn(g, 540, 1000, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => {
    const s = p.ella(g, t, 540, 820, 2.2, { cara: "llora", semilla: 14 });
    const bx = 540, by = 1520, ap = su(tr(t, T0, Tlag));
    m.manoLuz(g, bx, by + 220, 1.1, 0, ap);
    p.botella(g, t, bx, by, 1.2, 0.15 + 0.6 * su(tr(t, Tlag, Tfin)), ap);
    for (let i = 0; i < 6; i++) { const tt = Tlag - 0.2 + i * 0.4; p.lagrima(g, s.ojos[i % 2][0], s.ojos[i % 2][1] + 60, bx + (i % 2 ? 10 : -10), by - 150, tr(t, tt, tt + 0.6)); }
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
