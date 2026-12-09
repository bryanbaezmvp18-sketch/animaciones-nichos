import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «abrazarlos» Barrido al parque: él abraza a su mamá y su papá; la cámara se acerca.
export const desde = (vv) => vv.frase(9).t("abrazarlos") - 0.1;
export const entrada = "barrido";
const T0 = f(9).t("abrazarlos") - 0.1, Tfin = f(9).t("agradecerles") + 0.27;
export function dibuja(g, t) {
  const u = su(tr(t, T0, T0 + 0.6));
  p.zoomEn(g, 540, 1300, mz(1, 1.12, su(tr(t, T0, Tfin))), () => {
    p.fondo(g, "parque-atardecer", t, T0, Tfin, {});
    Q(g, t, p.PAPA, mz(960, 820, u), 1850, 0.95, { cara: "feliz", pose: "brazos abiertos", giro: -0.4, semilla: 4 });
    k.abrazoLado(g, t, { ...p.EL }, { ...p.MAMI }, 440, 1860, 1.0, { caraA: "paz", caraB: "feliz", juntos: u, luz: 0.4 });
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
