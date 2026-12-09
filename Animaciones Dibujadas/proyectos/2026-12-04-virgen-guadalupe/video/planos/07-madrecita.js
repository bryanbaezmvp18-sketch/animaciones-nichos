import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Madrecita mía, tú conoces» Barrido: la Virgen, de cerca, inclina la cabeza y sonríe con ternura; la cámara se acerca.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "barrido";
const T0 = f(3).inicio, Tfin = f(3).t("preocupaciones");
export function dibuja(g, t) {
  p.zoomEn(g, 540, 900, mz(1.6, 1.8, su(tr(t, T0, Tfin))), () => {
    p.fondo(g, "iglesia-amanecer", t, T0, Tfin, { oscuro: 0.35 });
    p.virgen(g, t, 540, 1900, 1.2, { cara: k.expresion("paz", "sonrie", su(tr(t, T0, T0 + 1))), inclina: -0.1 });
  });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
