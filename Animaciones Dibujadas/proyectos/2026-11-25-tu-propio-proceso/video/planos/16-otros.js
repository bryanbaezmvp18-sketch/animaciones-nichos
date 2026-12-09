import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const CEL = { izq: [-40, 150], der: [40, 150] };
// «Porque mientras tú admiras las bendiciones de otros,» Barrido: desde su ventana mira la casa de enfrente, llena de luz
// y de fiesta.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "barrido";
const T0 = f(9).inicio, Tadm = f(9).t("admiras"), Tfin = f(9).t("podrias");
export function dibuja(g, t) {
  zoomEn(g, 540, 900, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    p.ventanaVecino(g, t, su(tr(t, T0, Tadm + 0.3)));
    const P = k.conVida(k.postura("de pie", null, 0, { cuello: -0.15, brazoA: 0.5, codoA: 1.6 }), t, 2);
    k.persona(g, 250, 2050 - k.alturaCadera(P) * 1.4, P, { esc: 1.4, t, triste: 0.5 });
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
