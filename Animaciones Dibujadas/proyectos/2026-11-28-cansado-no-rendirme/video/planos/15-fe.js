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
// «Cuando pierda la esperanza, renueva mi fe.» Barrido al primer plano: sostiene una vela apagada; en «renueva» se enciende
// y le ilumina la cara.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "barrido";
const T0 = f(9).inicio, Tren = f(9).t("renueva"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#1a1210", "#050303");
  const ll = su(tr(t, Tren - 0.1, Tren + 0.4));
  zoomEn(g, 540, 1100, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const s = p.elCara(g, t, 540, 880, 2.0, { cara: k.expresion("triste", "esperanza", ll), pose: "sostiene", luz: ll, semilla: 17 });
    m.vela(g, t, medio(s)[0], medio(s)[1] - 20, 1.3, 0.7, ll);
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
