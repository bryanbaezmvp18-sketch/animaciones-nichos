import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const noche = (g, t, c, o = {}) => p.conCam(g, c, (g) => m.cuarto(g, t, o));
const oscuro = (g, a = "#1a1210", b = "#070505") => { const bg = g.createRadialGradient(540, 1000, 0, 540, 1000, 1300); bg.addColorStop(0, a); bg.addColorStop(1, b); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «…de fracasar,» Barrido a su escritorio: papeles arrugados caen; ella con la cara en las manos.
export const desde = (vv) => vv.frase(2).t("fracasar");
export const entrada = "barrido";
const T0 = f(2).t("fracasar"), Tfin = f(2).t("perder");
export function dibuja(g, t) {
  oscuro(g, "#2a1c14", "#0a0605");
  const z = mz(1.0, 1.08, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1200); g.scale(z, z); g.translate(-540, -1200);
  k.luzCalida(g, 820, 1180, 700, 0.9);
  p.ella(g, t, 540, 1030, 1.35, { postura: "sentada", silla: false, cara: "llora", pose: "cara en las manos", semilla: 4 });
  // el escritorio, la lámpara y los papeles
  g.fillStyle = "#4a2e1e"; g.fillRect(-100, 1400, 1280, 40); g.fillStyle = "#2a1a10"; g.fillRect(-100, 1440, 1280, 600);
  g.fillStyle = "#2a1c14"; g.fillRect(830, 1180, 14, 220); g.fillStyle = "#e8c48a"; g.beginPath(); g.moveTo(760, 1180); g.lineTo(900, 1180); g.lineTo(860, 1100); g.lineTo(800, 1100); g.closePath(); g.fill();
  const az = k.azar(6);
  for (let i = 0; i < 7; i++) { const d = az() * 0.5, u = su(tr(t, T0 + d, T0 + d + 0.45)), x = 160 + az() * 760, y = mz(500, 1385 - az() * 10, u); g.fillStyle = "#efe6d6"; g.beginPath(); g.arc(x, y, 34 + az() * 14, 0, Math.PI * 2); g.fill(); g.strokeStyle = "rgba(90,70,50,0.5)"; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 20, y - 8); g.lineTo(x + 6, y + 4); g.lineTo(x + 18, y - 14); g.stroke(); }
  g.restore();
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
