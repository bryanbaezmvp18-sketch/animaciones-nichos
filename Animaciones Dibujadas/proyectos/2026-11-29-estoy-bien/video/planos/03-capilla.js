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
// «Señor, hoy vengo delante de ti con el corazón cansado» Barrido a una capilla vacía: entra la luz del vitral; él se
// arrodilla en el haz de luz.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "barrido";
const T0 = f(2).inicio, Tven = f(2).t("vengo"), Tfin = f(2).t("y");
export function dibuja(g, t) {
  zoomEn(g, 540, 1300, mz(1.0, 1.15, su(tr(t, T0, Tfin))), () => {
    p.capilla(g, t, 0.6 + 0.4 * su(tr(t, T0, Tven + 0.5)));
    const ar = su(tr(t, Tven - 0.2, Tven + 0.3));
    dos(g, ar, () => p.el(g, t, 540, 1760, 0.75, { cara: "cansada", pose: "abajo", semilla: 3 }), () => p.el(g, t, 540, 1760, 0.75, { postura: "arrodillada", cara: "ora", pose: "orando", luz: 0.7, semilla: 3 }));
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
