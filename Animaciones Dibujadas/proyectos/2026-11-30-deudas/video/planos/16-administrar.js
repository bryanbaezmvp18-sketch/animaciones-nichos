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
// «…y dame sabiduría para administrar lo poco o mucho que tenga.» Barrido: reparte sus monedas en tres frascos: CASA,
// COMIDA y AHORRO.
export const desde = (vv) => vv.frase(7).t("y");
export const entrada = "barrido";
const T0 = f(7).t("y"), Tadm = f(7).t("administrar"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  calido(g);
  zoomEn(g, 540, 1300, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const s = p.elCara(g, t, 540, 860, 1.4, { cara: k.expresion("preocupada", "sonrie", su(tr(t, Tadm, Tfin))), pose: "sostiene", semilla: 15 });
    mesa(g);
    p.frascos(g, t, 540, 1340, 0.85, tr(t, Tadm - 0.4, Tfin));
    for (let i = 0; i < 3; i++) { const t0 = Tadm - 0.4 + i * 0.6; p.moneda(g, medio(s)[0], medio(s)[1], 345 + i * 195, 1200, tr(t, t0, t0 + 0.5)); }
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
