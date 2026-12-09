import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «En el nombre de Jesús, amén.» Zoom a la capilla: él, su esposa y su hija, de rodillas ante la Virgen; «AMÉN» en
// letras de luz.
export const desde = (vv) => vv.frase(13).inicio;
export const entrada = "zoom";
const T0 = f(13).inicio, Tam = f(13).t("amen"), Tfin = T0 + 3;
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1300, mz(1.12, 1.0, su(tr(t, T0, Tfin))), () => {
    p.fondo(g, "capilla-vitral", t, T0, Tfin, { oscuro: 0.35 });
    p.virgen(g, t, 540, 1500, 0.8, { cara: "sonrie" });
    p.el(g, t, 300, 1890, 0.95, { postura: "arrodillada", cara: "ora", pose: "orando", giro: 0.3, luz: 0.6, semilla: 2 });
    Q(g, t, p.HIJA, 540, 1900, 0.8, { postura: "arrodillada", cara: "ora", pose: "orando", semilla: 19 });
    Q(g, t, p.ESPOSA, 780, 1890, 0.92, { postura: "arrodillada", cara: "ora", pose: "orando", giro: -0.3, luz: 0.6, semilla: 17 });
  });
  k.palabraAnimada(g, "AMÉN", 540, 760, t, Tam - 0.05, { tam: 190 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
