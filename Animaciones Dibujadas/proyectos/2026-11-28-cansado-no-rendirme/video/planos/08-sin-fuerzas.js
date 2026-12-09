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
const noche = (g) => { p.oscuro(g, "#1c1a2a", "#05050a"); };
const luzArriba = (g, t, a) => { k.rayosLuz(g, t, 540, -200, 0, 700, 1700, 0.8 * a); k.luzCalida(g, 540, 600, 900, 0.8 * a); };
// «Señor, hay días en los que siento que ya no tengo fuerzas para continuar.» Barrido: sentado en el suelo, sin fuerzas; a
// su lado una pila casi vacía parpadea en rojo.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "barrido";
const T0 = f(4).inicio, Tfue = f(4).t("fuerzas"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#24202a", "#06060a");
  zoomEn(g, 540, 1300, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    p.el(g, t, 460, 1780, 1.2, { postura: "arrodillada", cara: "cansada", pose: { izq: [-80, 300], der: [80, 300] }, inclina: 0.15, semilla: 11 });
    const parp = 0.5 + 0.5 * Math.sin(t * 8);
    g.save(); g.globalAlpha = mz(1, parp, su(tr(t, Tfue - 0.3, Tfue))); p.bateria(g, t, 860, 1550, 1.2, mz(0.3, 0.08, su(tr(t, T0, Tfue)))); g.restore();
  });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
