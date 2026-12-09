import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const manana = (g) => { const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#f6c890"); bg.addColorStop(1, "#7a4a30"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); k.luzCalida(g, 540, 800, 1000, 0.7); };
const ESPOSO = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { ...p.ESPOSO, ...o, t, esc });
const HIJA = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { ...p.HIJA, ...o, t, esc });
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «No sé qué dificultades encontraré,» Barrido: delante del camino, rocas y una niebla espesa; ella se detiene, preocupada.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "barrido";
const T0 = f(3).inicio, Tfin = f(3).t("ni");
export function dibuja(g, t) {
  p.oscuro(g, "#3a3a44", "#141418");
  zoomEn(g, 540, 1300, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    g.fillStyle = "#24222a"; g.fillRect(0, 1700, 1080, 220);
    for (const [x, r] of [[700, 120], [880, 80], [600, 70]]) { const rg = g.createRadialGradient(x - 20, 1680 - r, 10, x, 1700 - r * 0.6, r * 1.3); rg.addColorStop(0, "#6a6470"); rg.addColorStop(1, "#2a2630"); g.fillStyle = rg; g.beginPath(); g.ellipse(x, 1700 - r * 0.5, r * 1.3, r, 0, Math.PI, 0); g.fill(); }
    p.ellaPie(g, t, 320, 1800, 1.1, { cara: "preocupada", pose: "abajo", giro: 0.4, semilla: 5 });
  });
  const az = k.azar(19); g.save(); for (let i = 0; i < 12; i++) { const nx = (az() * 1300 + t * 30) % 1300 - 100, ny = 900 + az() * 900; const ng = g.createRadialGradient(nx, ny, 0, nx, ny, 300); ng.addColorStop(0, "rgba(200,200,210,0.22)"); ng.addColorStop(1, "rgba(200,200,210,0)"); g.fillStyle = ng; g.fillRect(nx - 300, ny - 300, 600, 600); } g.restore();
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.4 });
}
