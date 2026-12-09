import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Y si tú todavía tienes a tus padres,» Barrido: él, de frente, señala a quien mira.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "barrido";
const T0 = f(11).inicio, Ttu = f(11).t("tu"), Tfin = f(11).t("no");
export function dibuja(g, t) {
  const z = k.golpeZoom(t, Ttu, 0.06);
  p.zoomEn(g, 540, 1100, z, () => {
    p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.15, z1: 1.22, oscuro: 0.1 });
    p.elCara(g, t, 540, 1000, 2.0, { cara: "sonrie", habla: 0.4, pose: k.poseFrente("abajo", "señala", su(tr(t, T0, Ttu + 0.2))), giro: 0.05, semilla: 2 });
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.6 });
}
