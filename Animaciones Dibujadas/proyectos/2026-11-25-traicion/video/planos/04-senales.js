import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const sepia = (g, a = 0.5) => { g.save(); g.globalCompositeOperation = "color"; g.fillStyle = `rgba(170,120,60,${a})`; g.fillRect(0, 0, 1080, 1920); g.restore(); };
// «Te preguntas cómo no viste las señales,» Zoom: ella sonreía tranquila, y en «señales» aparecen a su alrededor las
// banderas rojas que no vio.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "zoom";
const T0 = f(3).inicio, Tsen = f(3).t("senales"), Tfin = f(3).t("pudiste") - 0.14;
export function dibuja(g, t) {
  p.oscuro(g, "#2a2030", "#0a0810");
  const s = p.ella(g, t, 540, 1150, 1.7, { cara: k.expresion("preocupada", "sorpresa", su(tr(t, Tsen - 0.2, Tsen + 0.3))), pose: k.poseFrente("abajo", "cara en las manos", 0.5 * su(tr(t, Tsen + 0.4, Tfin))), semilla: 6 });
  p.banderas(g, t, s.cabeza[0], s.cabeza[1] + 80, tr(t, Tsen - 0.4, Tfin));
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
