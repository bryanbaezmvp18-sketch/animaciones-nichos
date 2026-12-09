import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Señor, hoy no quiero pedirte una vida perfecta…» Fotograma 0: la cámara cae entre billetes, monedas y regalos que flotan brillando alrededor de ella… en «perfecta» todo se desvanece y ella sonríe sin ellos.
export const desde = 0;
const T0 = 0, Tfin = f(1).t("solo");
export function dibuja(g, t) {
  p.fondo(g, "sala-dia", t, T0, Tfin, { z0: 1.25, z1: 1.06, oscuro: 0.15 });
  const va = ap(t, f(1).t("perfecta") - 0.1, f(1).t("perfecta") + 0.5), entra = k.sale(tr(t, 0, 1.0));
  p.mami(g, t, 540, 1820, 1.15, { cara: k.expresion("neutra", "sonrie", va), pose: k.poseFrente("abajo", "mano al pecho", va), giro: 0.1 * Math.sin(t), semilla: 1 });
  [["billetes", 220, 700], ["regalo", 860, 820], ["monedas", 260, 1150], ["billetes", 840, 1250], ["monedas", 600, 560], ["regalo", 170, 950]].forEach(([o, x, y], i) => {
    const yy = mz(y - 900, y, entra) + Math.sin(t * 2 + i) * 20 - va * 300;
    k.objeto(g, o, x, yy, 1.1, { al: 1 - va, rot: Math.sin(t + i) * 0.25 }); k.brillo(g, x, yy, 140, "255,226,150", 0.5 * (1 - va));
  });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
