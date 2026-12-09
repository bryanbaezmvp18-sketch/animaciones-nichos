import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../noche.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «Señor, hoy termino este día y quiero» Fotograma 0: de noche, él se sienta al borde de la cama, agotado, la cara en las manos; la luna en la ventana. La cámara entra rápido.
export const desde = 0;
const T0 = 0, Tfin = f(1).t("poner") - 0.1;
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1100, mz(1.3, 1.06, k.sale(tr(t, 0, 1.4))) * mz(1, 1.04, u(t)), () => {
    p.cuartoNoche(g, t);
    const cara = k.expresion("cansada", "triste", su(tr(t, 0.8, 2)));
    p.el(g, t, 360, 1640, 1.15, { postura: "sentada", silla: false, cara, pose: k.poseFrente("cara en las manos", "manos al pecho", su(tr(t, f(1).t("dia"), f(1).t("quiero")))), semilla: 1 });
    k.objeto(g, "reloj", 870, 1320, 0.9);
  });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
