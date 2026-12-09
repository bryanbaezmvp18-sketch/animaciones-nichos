import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const noche = (g) => p.oscuro(g, "#1c1a2a", "#05050a");
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «Pero aquí estoy, Dios mío, hablando contigo,» Destello a la capilla: arrodillado en la luz del vitral, le habla a Dios.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "destello";
const T0 = f(7).inicio, Tfin = f(7).t("porque");
export function dibuja(g, t) {
  zoomEn(g, 540, 1300, mz(1.2, 1.35, su(tr(t, T0, Tfin))), () => {
    p.capilla(g, t, 1);
    p.el(g, t, 540, 1760, 0.85, { postura: "arrodillada", cara: "ora arriba", habla: 0.6, pose: "manos al pecho", luz: 1, semilla: 11 });
  });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
