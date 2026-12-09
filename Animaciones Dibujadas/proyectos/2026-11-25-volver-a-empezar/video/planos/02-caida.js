import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
// «…tan fuerte que ya no sabes cómo volver a empezar?» Destello: cae de rodillas bajo la lluvia, con la cara en las manos.
export const desde = (vv) => vv.frase(1).t("golpeo");
export const entrada = "destello";
const T0 = f(1).t("golpeo"), Tfue = f(1).t("fuerte"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#1c1c28", "#05050a");
  zoomEn(g, 540, 1300, mz(1.05, 1.18, su(tr(t, T0, Tfin))), () => k.figura(g, 540, 1780, { ...p.ELLA, postura: "arrodillada", cara: "llora", pose: k.poseFrente("abajo", "cara en las manos", su(tr(t, Tfue - 0.2, Tfue + 0.4))), inclina: 0.1, t, esc: 1.3, semilla: 3 }));
  p.lluvia(g, t, 1);
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.4 });
}
