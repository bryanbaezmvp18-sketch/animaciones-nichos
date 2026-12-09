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
// «Y aunque mi corazón esté cansado, todavía confío en ti.» Destello: arrodillado, con las manos en el pecho, mira arriba;
// baja la luz y su corazón brilla.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "destello";
const T0 = f(6).inicio, Tcon = f(6).t("confio"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a1c18", "#08060a");
  const u = su(tr(t, Tcon - 0.4, Tcon + 0.3));
  luzArriba(g, t, 0.4 + 0.6 * u);
  zoomEn(g, 540, 1250, mz(1.05, 1.18, su(tr(t, T0, Tfin))), () => {
    const s = p.el(g, t, 540, 1780, 1.3, { postura: "arrodillada", cara: k.expresion("cansada", "ora arriba", u), pose: "manos al pecho", luz: u, semilla: 14 });
    k.brillo(g, medio(s)[0], medio(s)[1] - 20, 300, "255,140,120", 0.7 * u); p.corazonLuz(g, medio(s)[0], medio(s)[1] - 20, 40, { al: u });
  });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
