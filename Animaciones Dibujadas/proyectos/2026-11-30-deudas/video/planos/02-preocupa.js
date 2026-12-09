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
// «…mientras por dentro te preocupa no saber cómo pagar tus deudas?» Barrido al primer plano: se le borra la sonrisa; a su
// alrededor flotan las facturas.
export const desde = (vv) => vv.frase(1).t("mientras");
export const entrada = "barrido";
const T0 = f(1).t("mientras"), Tpre = f(1).t("preocupa"), Tdeu = f(1).t("deudas"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#3a2a20", "#0e0806");
  const u = su(tr(t, Tpre - 0.3, Tpre + 0.4));
  zoomEn(g, 540, 1000, mz(1.0, 1.08, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tdeu, 0.04), () => {
    const s = p.elCara(g, t, 540, 960, 2.3, { cara: k.expresion("sonrie", "preocupada", u), pose: "abajo", semilla: 5 });
    const az = k.azar(33); for (let i = 0; i < 6; i++) { const a = su(tr(t, Tpre + i * 0.15, Tpre + i * 0.15 + 0.4)); if (a <= 0) continue; g.save(); g.globalAlpha = a; g.translate(s.cabeza[0] + Math.cos(i * 1.1 + 2.4) * 380, s.cabeza[1] - 100 + Math.sin(i * 1.1 + 2.4) * 250 + Math.sin(t * 2 + i) * 10); g.rotate((az() - 0.5) * 0.5); g.fillStyle = "#efe6d6"; g.fillRect(-70, -45, 140, 90); g.fillStyle = "#d02a24"; g.font = "800 40px Figtree"; g.textAlign = "center"; g.fillText("$", 0, 14); g.restore(); }
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
