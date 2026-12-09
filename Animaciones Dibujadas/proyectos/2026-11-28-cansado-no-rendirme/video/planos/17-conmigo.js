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
// «…recuérdame que tú sigues conmigo.» Destello: una figura de luz se sienta a su lado en el banco y le pone la mano en el
// hombro; él sonríe.
export const desde = (vv) => vv.frase(10).t("recuerdame");
export const entrada = "destello";
const T0 = f(10).t("recuerdame"), Tcon = f(10).t("conmigo"), Tfin = f(11).inicio;
import { banco } from "./16-solo.js";
export function dibuja(g, t) {
  noche(g);
  const u = su(tr(t, T0, Tcon));
  zoomEn(g, 540, 1300, mz(1.05, 1.15, su(tr(t, T0, Tfin))), () => {
    g.fillStyle = "#0e0c14"; g.fillRect(0, 1700, 1080, 220);
    banco(g);
    p.figuraLuz(g, t, 680, 1700, 0.95, u, { postura: "sentada", silla: false, pose: { izq: [-200, 0], der: [70, 220] }, giro: -0.4 });
    p.el(g, t, 400, 1700, 0.95, { postura: "sentada", silla: false, cara: k.expresion("triste", "paz", su(tr(t, Tcon - 0.3, Tfin))), pose: { izq: [-70, 220], der: [70, 220] }, luz: u, giro: 0.3, semilla: 18 });
  });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
