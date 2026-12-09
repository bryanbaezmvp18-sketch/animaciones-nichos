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
// «Señor, estoy cansado,» Fotograma 0: de noche, sentado al borde de la cama, encorvado y agotado.
export const desde = 0;
const Tcan = f(1).t("cansado"), Tfin = f(1).t("pero");
export function dibuja(g, t) {
  zoomEn(g, 540, 1250, mz(1.0, 1.12, su(tr(t, 0, Tfin))) * k.golpeZoom(t, Tcan, 0.04), () => {
    p.camaNoche(g, t, 0.5);
    p.elCara(g, t, 460, 1180, 1.15, { postura: "sentada", silla: false, cara: "cansada", pose: { izq: [-60, 230], der: [60, 230] }, inclina: 0.15, semilla: 2 });
  });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
