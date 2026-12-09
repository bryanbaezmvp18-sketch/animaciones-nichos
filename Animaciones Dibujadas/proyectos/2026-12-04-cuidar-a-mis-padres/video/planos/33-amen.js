import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «En el nombre de Jesús, amén.» Zoom a la playa al atardecer: los tres abrazados de lado, la cámara se aleja; «AMÉN» en
// letras de luz.
export const desde = (vv) => vv.frase(13).inicio;
export const entrada = "zoom";
const T0 = f(13).inicio, Tam = f(13).t("amen"), Tfin = T0 + 4;
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1300, mz(1.15, 1.0, su(tr(t, T0, Tfin))), () => {
    p.fondo(g, "playa-atardecer", t, T0, Tfin, {});
    k.rayosLuz(g, t, 540, 900, -Math.PI / 2, 700, 1200, 0.45);
    Q(g, t, p.PAPA, 830, 1850, 0.92, { cara: "paz", pose: "manos al pecho", giro: -0.4, luz: 0.6, semilla: 4 });
    k.abrazoLado(g, t, { ...p.EL }, { ...p.MAMI }, 420, 1860, 0.98, { caraA: "paz", caraB: "paz", juntos: 1, luz: 0.6 });
  });
  k.palabraAnimada(g, "AMÉN", 540, 860, t, Tam - 0.05, { tam: 190 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
