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
// «…recuérdame que mi situación económica no define mi valor.» Zoom al primer plano: sostiene una gema que brilla.
// «TU VALOR».
export const desde = (vv) => vv.frase(8).t("recuerdame");
export const entrada = "zoom";
const T0 = f(8).t("recuerdame"), Tval = f(8).t("valor"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#1c2430", "#06080c");
  const u = su(tr(t, Tval - 0.6, Tval + 0.2));
  k.luzCalida(g, 540, 1200, 800, 0.4 + 0.4 * u, "180,220,255");
  zoomEn(g, 540, 1150, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const s = p.elCara(g, t, 540, 880, 1.9, { cara: k.expresion("triste", "sonrie", u), pose: "sostiene", luz: u, semilla: 17 });
    p.gema(g, t, medio(s)[0], medio(s)[1] - 110, 1.0 + 0.2 * u, 0.5 + 0.5 * u);
  });
  k.palabraAnimada(g, "TU VALOR", 540, 1700, t, Tval - 0.05, { tam: 110 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
