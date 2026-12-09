import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «En el nombre de Jesús, amén.» Zoom: Jesús, con los brazos abiertos y la luz detrás; la familia ora a sus pies.
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "zoom";
const T0 = f(12).inicio, Tfin = T0 + 3;
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1200, mz(1.12, 1.0, su(tr(t, T0, Tfin))), () => {
    p.fondo(g, "cielo-nubes", t, T0, Tfin, {});
    k.rayosLuz(g, t, 540, -200, 0, 900, 1900, 0.6);
    Q(g, t, { tipo: "jesus" }, 540, 1500, 0.9, { cara: "sonrie", pose: "brazos abiertos", luz: 0.8, semilla: 2 });
    [[M.PADRE, 200, 4], [M.MADRE, 420, 21], [{ ...M.HIJO, tono: "moreno" }, 650, 9], [M.NINA, 870, 12]].forEach(([P, x, s]) => Q(g, t, P, x, 1780, P === M.NINA ? 0.5 : 0.62, { postura: "arrodillada", cara: "ora", pose: "orando", giro: (540 - x) / 1100, luz: 0.6, semilla: s }));
  });
  M.veloArriba(g, 0.45);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
