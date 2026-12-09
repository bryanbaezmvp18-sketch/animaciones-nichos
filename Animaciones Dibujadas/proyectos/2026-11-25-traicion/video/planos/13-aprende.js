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
// «Aprende de lo sucedido,» Zoom: sentada, escribe en su cuaderno lo que aprendió.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "zoom";
const T0 = f(10).inicio, Tfin = f(10).t("establece");
export function dibuja(g, t) {
  p.oscuro(g, "#2a1c14", "#0a0605");
  k.luzCalida(g, 800, 1100, 700, 0.9);
  zoomEn(g, 540, 1200, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    const s = p.ella(g, t, 540, 900, 1.6, { postura: "sentada", silla: false, cara: k.expresion("cansada", "esperanza", su(tr(t, T0, Tfin))), pose: { izq: [-70, 190], der: [60 + Math.sin(t * 9) * 12, 190] }, semilla: 10 });
    p.cuaderno(g, t, medio(s)[0], medio(s)[1] + 30, 1.2, tr(t, T0 + 0.1, Tfin + 0.2));
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
