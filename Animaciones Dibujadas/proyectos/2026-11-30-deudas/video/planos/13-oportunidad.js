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
const mesa = (g) => { g.fillStyle = "#4a2e1e"; g.fillRect(-100, 1400, 1280, 40); g.fillStyle = "#2a1a10"; g.fillRect(-100, 1440, 1280, 600); };
const lampara = (g) => { g.fillStyle = "#2a1c14"; g.fillRect(860, 1180, 14, 220); g.fillStyle = "#e8c48a"; g.beginPath(); g.moveTo(790, 1180); g.lineTo(930, 1180); g.lineTo(890, 1100); g.lineTo(830, 1100); g.closePath(); g.fill(); k.luzCalida(g, 860, 1180, 700, 0.9); };
// «…y una oportunidad para salir de esta situación.» Barrido: una puerta se abre llena de luz y él la mira con esperanza.
export const desde = (vv) => vv.frase(6).t("y");
export const entrada = "barrido";
const T0 = f(6).t("y"), Topo = f(6).t("oportunidad"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  const c = { x: 540, y: 1260, z: mz(1.15, 1.3, su(tr(t, T0, Tfin))) };
  p.amanecer(g, t, c, 0.7);
  const ab = su(tr(t, Topo - 0.2, Topo + 0.8));
  p.conCam(g, c, (g) => {
    pu.puerta(g, 650, 1660, 300, 620, { abre: ab, luz: 0.6 + 0.4 * ab, t });
    k.brillo(g, 650, 1350, 600, "255,214,150", 0.7 * ab);
    p.el(g, t, 330, 1700, 0.95, { cara: k.expresion("preocupada", "esperanza", ab), pose: k.poseFrente("abajo", "mano extendida", su(tr(t, Topo, Tfin))), giro: 0.5, luz: ab, semilla: 13 });
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.6, bokeh: 0.4 });
}
