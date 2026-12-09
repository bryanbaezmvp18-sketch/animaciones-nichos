import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Y entonces comprenderás que el tiempo» Barrido: un reloj enorme en la pared corre deprisa; él lo mira desde abajo. En
// «tiempo», golpe de zoom.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "barrido";
const T0 = f(2).inicio, Tti = f(2).t("tiempo"), Tfin = f(2).t("con");
export function dibuja(g, t) {
  const z = k.golpeZoom(t, Tti, 0.08) * mz(1, 1.1, su(tr(t, T0, Tfin)));
  p.zoomEn(g, 540, 1000, z, () => {
    p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.35 });
    k.brillo(g, 540, 900, 600, "255,214,150", 0.4);
    p.reloj(g, t * 6, 540, 900, 300, 6);
    p.elCara(g, t, 540, 1560, 1.6, { cara: "sorpresa", pose: "abajo", giro: 0.1, semilla: 2 });
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
