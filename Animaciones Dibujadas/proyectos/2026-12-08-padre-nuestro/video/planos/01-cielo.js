import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../padre.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «Padre nuestro que estás en el cielo,» Fotograma 0: la cámara sube veloz desde un campo hasta el cielo abierto, donde la luz rompe entre las nubes; ella, abajo, abre los brazos.
export const desde = 0;
const T0 = 0, Tfin = f(1).t("santificado");
export function dibuja(g, t) {
  const sube = k.sale(tr(t, 0, 1.6));
  p.fondo(g, "cielo-nubes", t, T0, Tfin, { z0: 1.35, z1: 1.08, y0: 1300, y1: 900 });
  k.rayosLuz(g, t, 540, -100, 0, 800, 1700, 0.3 + 0.6 * sube);
  k.brillo(g, 540, 200, 900, "255,236,200", 0.3 + 0.5 * sube);
  p.ella(g, t, 540, mz(2600, 1960, sube), 1.2, { cara: "ora arriba", pose: k.poseFrente("abajo", "brazos abiertos", sube), semilla: 1 });
  p.dorado(g, 0.2);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
