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
// «Señor, hoy pongo mis preocupaciones en tus manos,» Destello: arrodillado, deja sus facturas en unas manos de luz enormes.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "destello";
const T0 = f(10).inicio, Tpre = f(10).t("preocupaciones"), Tfin = f(10).t("pero");
export function dibuja(g, t) {
  p.oscuro(g, "#4a3420", "#120c06");
  k.rayosLuz(g, t, 540, -200, 0, 700, 1700, 0.6);
  zoomEn(g, 540, 1250, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    m.manoLuz(g, 400, 900, 1.6, 2.6, 1); m.manoLuz(g, 700, 900, 1.6, -2.6, 1);
    const a = su(tr(t, Tpre - 0.3, Tpre + 0.6));
    for (let i = 0; i < 4; i++) { g.save(); g.translate(mz(540, 500 + i * 30, a), mz(1400, 820 - i * 14, a)); g.rotate((i - 1.5) * 0.15); g.fillStyle = "#efe6d6"; g.fillRect(-60, -38, 120, 76); g.fillStyle = "#d02a24"; g.font = "800 34px Figtree"; g.textAlign = "center"; g.fillText("$", 0, 12); g.restore(); }
    p.el(g, t, 540, 1800, 1.1, { postura: "arrodillada", cara: "ora arriba", pose: k.poseFrente("sostiene", "manos al cielo", a), luz: 1, semilla: 19 });
  });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
