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
// «…pero no quiero rendirme.» Zoom al primer plano: levanta la mirada, cansado pero decidido.
export const desde = (vv) => vv.frase(1).t("pero");
export const entrada = "zoom";
const T0 = f(1).t("pero"), Tren = f(1).t("rendirme"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  noche(g);
  const u = su(tr(t, T0, Tren + 0.3));
  k.luzCalida(g, 540, 900, 800, 0.3 + 0.4 * u);
  zoomEn(g, 540, 1000, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => p.elCara(g, t, 540, 940, 2.5, { cara: k.expresion("cansada", { enojo: 0.35, sonrisa: 0, alza: 0.3 }, u), pose: "manos al pecho", luz: 0.4 * u, semilla: 3 }));
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
