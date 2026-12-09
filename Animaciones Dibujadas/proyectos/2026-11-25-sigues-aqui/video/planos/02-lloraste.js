import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as mi from "../miedo.js";
import * as pu from "../puerta.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
// «…en la que lloraste pensando que no podrías soportar un día más?» Zoom al primer plano: llora y se seca las lágrimas.
export const desde = (vv) => vv.frase(1).t("lloraste");
export const entrada = "zoom";
const T0 = f(1).t("lloraste"), Tsop = f(1).t("soportar"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.camaNoche(g, t, 0.5); g.fillStyle = "rgba(0,0,0,0.5)"; g.fillRect(0, 0, 1080, 1920);
  zoomEn(g, 540, 1000, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    p.ella(g, t, 540, 920, 2.6, { cara: "llora", pose: k.poseFrente("abajo", "seca lágrima", su(tr(t, Tsop - 0.3, Tsop + 0.3))), giro: 0.15, semilla: 3 });
  });
  g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = "rgba(120,140,200,0.3)"; g.fillRect(0, 0, 1080, 1920); g.restore();
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.5 });
}
