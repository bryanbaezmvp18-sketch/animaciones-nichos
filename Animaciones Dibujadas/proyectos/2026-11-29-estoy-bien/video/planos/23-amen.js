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
// «Amén.» Zoom al primer plano: en paz, sonríe con la luz dorada en la cara. «AMÉN».
export const desde = (vv) => vv.frase(16).inicio - 0.1;
export const entrada = "zoom";
const T0 = f(16).inicio - 0.1, FIN = v.duracion;
export function dibuja(g, t) {
  p.oscuro(g, "#4a2e1c", "#120a06");
  k.luzCalida(g, 540, 900, 1000, 0.9);
  zoomEn(g, 540, 1000, mz(1.0, 1.06, su(tr(t, T0, FIN))), () => p.elCara(g, t, 540, 1000, 2.4, { cara: "paz", pose: "manos al pecho", luz: 1, semilla: 20 }));
  k.palabraAnimada(g, "AMÉN", 540, 1650, t, T0 + 0.12, { tam: 170 });
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.6 });
}
