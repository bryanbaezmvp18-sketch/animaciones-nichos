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
// «…solo te pido fuerzas para enfrentarlos.» Zoom: firme ante el muro, la luz lo llena y el muro se agrieta. «FUERZAS».
export const desde = (vv) => vv.frase(7).t("solo");
export const entrada = "zoom";
const T0 = f(7).t("solo"), Tfue = f(7).t("fuerzas"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  const u = su(tr(t, Tfue - 0.3, Tfue + 0.4));
  zoomEn(g, 540, 1350, mz(1.0, 1.12, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tfue, 0.05), () => {
    p.muro(g, t, tr(t, Tfue, Tfin + 0.3), 0.3 + 0.5 * u);
    p.el(g, t, 540, 1800, 1.0, { cara: k.expresion("preocupada", "esperanza", u), pose: k.poseFrente("abajo", "en la cintura", u), luz: u, semilla: 15 });
  });
  k.palabraAnimada(g, "FUERZAS", 540, 680, t, Tfue - 0.05, { tam: 120 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
