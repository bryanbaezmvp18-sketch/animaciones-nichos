import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../padre.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «Hágase tu voluntad en la tierra como en el cielo.» Barrido vertical: la cámara baja del cielo al campo de trigo, donde ella camina con las manos abiertas.
export const desde = (vv) => vv.frase(2).t("hagase");
export const entrada = "barrido-v";
const T0 = f(2).t("hagase"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.fondo(g, "campo-trigo", t, T0, Tfin, { z0: 1.1, z1: 1.04, y0: 700, y1: 1000 });
  p.dorado(g, 0.2);
  p.ella(g, t, 540, mz(1700, 1880, su(u(t))), 1.05, { cara: "paz", pose: k.poseFrente("brazos abiertos", "manos al cielo", su(tr(t, f(2).t("tierra"), f(2).t("cielo")))), semilla: 3 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
