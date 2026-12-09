import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «¿Alguna vez has llorado en silencio,» Desde el fotograma 0 la cámara entra deprisa en el cuarto de noche: él, sentado
// en la cama, llora con la cara en las manos; llueve en la ventana.
export const desde = () => 0;
export const entrada = "corte";
const Tfin = f(1).t("deseando");
export function dibuja(g, t) {
  const z = mz(1.0, 1.45, k.entra(tr(t, 0, 1.3))) * mz(1, 1.05, tr(t, 1.3, Tfin));
  p.zoomEn(g, 540, 1250, z, () => {
    p.fondo(g, "dormitorio-noche", t, 0, Tfin, { oscuro: 0.3, tinte: "90,110,170", tinteAl: 0.35 });
    p.el(g, t, 540, 1820, 1.15, { postura: "sentada", silla: false, cara: "llora", pose: "cara en las manos", semilla: 2 });
  });
  p.lluvia(g, t, 0.8);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
