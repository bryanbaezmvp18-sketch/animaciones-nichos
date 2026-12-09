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
// «Bendice mi trabajo,» Barrido: trabaja en su taller; un rayo de luz baja sobre sus manos.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido";
const T0 = f(7).inicio, Tben = f(7).t("bendice"), Tfin = f(7).t("abre");
export function dibuja(g, t) {
  p.oscuro(g, "#3a2a1c", "#100a06");
  const u = su(tr(t, Tben - 0.1, Tben + 0.6));
  k.rayosLuz(g, t, 540, -200, 0, 600, 1600, 0.8 * u);
  zoomEn(g, 540, 1250, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    // la mesa de trabajo con la madera y el martillo
    const golpe = Math.max(0, Math.sin(t * 9));
    p.el(g, t, 540, 1800, 1.2, { cara: k.expresion({ enojo: 0.2, cierra: 0.3 }, "esperanza", u), pose: { izq: [-90, 200], der: [150, 120 - golpe * 120] }, luz: u, semilla: 14 });
    g.fillStyle = "#6a4428"; g.fillRect(140, 1450, 800, 40); g.fillStyle = "#3a2214"; g.fillRect(170, 1490, 30, 300); g.fillRect(880, 1490, 30, 300);
    g.fillStyle = "#c89a5a"; g.fillRect(300, 1410, 420, 40);
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
