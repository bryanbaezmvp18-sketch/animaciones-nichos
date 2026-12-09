import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Virgencita de Guadalupe,» Barrido hacia arriba: la Virgen grande, de frente, con su resplandor; la cámara sube por ella.
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "barrido-v";
const T0 = f(12).inicio, Tfin = f(12).t("acompana");
export function dibuja(g, t) {
  const u = su(tr(t, T0, Tfin));
  p.zoomEn(g, 540, 1100, 1.25, () => {
    g.save(); g.translate(0, mz(-200, 150, u));
    p.fondo(g, "iglesia-amanecer", t, T0, Tfin, { oscuro: 0.3 });
    p.virgen(g, t, 540, 1850, 1.15, { cara: "paz" });
    g.restore();
  });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
