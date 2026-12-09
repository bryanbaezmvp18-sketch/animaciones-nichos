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
// «…pero también me comprometo a hacer mi parte.» Barrido: se pone de pie decidido, se arremanga y carga cajas en su
// trabajo al amanecer.
export const desde = (vv) => vv.frase(10).t("pero");
export const entrada = "barrido";
const T0 = f(10).t("pero"), Tcom = f(10).t("comprometo"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  const c = { x: 540, y: 1260, z: mz(1.2, 1.3, su(tr(t, T0, Tfin))) };
  p.amanecer(g, t, c, 0.7);
  p.conCam(g, c, (g) => {
    const s = p.el(g, t, mz(380, 560, su(tr(t, Tcom, Tfin + 0.3))), 1720, 1.0, { cara: { enojo: 0.35, sonrisa: 0.2 }, pose: "sostiene", giro: 0.4, semilla: 20 });
    g.fillStyle = "#a0703a"; g.fillRect(medio(s)[0] - 90, medio(s)[1] - 140, 180, 130); g.strokeStyle = "#6a4422"; g.lineWidth = 6; g.strokeRect(medio(s)[0] - 90, medio(s)[1] - 140, 180, 130); g.beginPath(); g.moveTo(medio(s)[0] - 90, medio(s)[1] - 100); g.lineTo(medio(s)[0] + 90, medio(s)[1] - 100); g.stroke();
    g.fillStyle = "#a0703a"; for (let i = 0; i < 3; i++) { g.fillRect(820, 1600 - i * 120, 160, 120); g.strokeRect(820, 1600 - i * 120, 160, 120); }
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55, bokeh: 0.4 });
}
