import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «sin saber cuánto los amo.» Barrido a la sala: él abraza a su mamá y su papá se une; en «amo» suben corazones.
export const desde = (vv) => vv.frase(4).t("sin");
export const entrada = "barrido";
const T0 = f(4).t("sin"), Tam = f(4).t("amo"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = su(tr(t, T0, T0 + 0.8));
  Q(g, t, p.PAPA, mz(980, 850, u), 1840, 0.92, { cara: "feliz", pose: "brazos abiertos", giro: -0.4, semilla: 4 });
  k.abrazoLado(g, t, { ...p.EL }, { ...p.MAMI }, 470, 1850, 1.0, { caraA: "llora", caraB: "feliz", juntos: u });
  p.corazonesSuben(g, t, 540, 1100, tr(t, Tam - 0.2, Tfin + 0.6));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
