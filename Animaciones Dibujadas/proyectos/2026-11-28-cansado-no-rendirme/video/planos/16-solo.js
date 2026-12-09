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
// «Y cuando sienta que estoy solo,» Barrido: sentado solo en un banco del parque, de noche, bajo una farola.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "barrido";
const T0 = f(10).inicio, Tfin = f(10).t("recuerdame");
function banco(g) { g.fillStyle = "#4a3020"; g.fillRect(260, 1420, 560, 30); g.fillRect(260, 1300, 560, 24); g.fillStyle = "#2a1a10"; g.fillRect(290, 1450, 20, 250); g.fillRect(770, 1450, 20, 250); }
export { banco };
export function dibuja(g, t) {
  noche(g);
  zoomEn(g, 540, 1300, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    g.fillStyle = "#0e0c14"; g.fillRect(0, 1700, 1080, 220);
    g.fillStyle = "#2a2830"; g.fillRect(940, 700, 18, 1000); g.fillStyle = "#f2e0a8"; g.beginPath(); g.arc(950, 690, 30, 0, Math.PI * 2); g.fill(); k.luzCalida(g, 950, 900, 600, 0.5);
    banco(g);
    p.el(g, t, 400, 1700, 0.95, { postura: "sentada", silla: false, cara: "triste", pose: { izq: [-70, 220], der: [70, 220] }, inclina: 0.1, semilla: 18 });
  });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
