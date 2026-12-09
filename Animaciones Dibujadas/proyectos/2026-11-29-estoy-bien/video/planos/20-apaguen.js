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
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «No permitas que las dificultades apaguen mi fe,» Destello: una llama pequeña en medio del viento oscuro; unas manos de luz
// la rodean y la protegen.
export const desde = (vv) => vv.frase(14).inicio;
export const entrada = "destello";
const T0 = f(14).inicio, Tapa = f(14).t("apaguen"), Tfin = f(14).t("ni");
export function dibuja(g, t) {
  p.oscuro(g, "#1a1218", "#050305");
  const prot = su(tr(t, Tapa - 0.2, Tfin));
  const llama = 0.6 + 0.4 * prot + (1 - prot) * Math.sin(t * 30) * 0.25;
  zoomEn(g, 540, 1300, mz(1.05, 1.2, su(tr(t, T0, Tfin))), () => {
    m.vela(g, t, 540, 1600, 2.0, 0.6, llama);
    g.strokeStyle = "rgba(200,210,230,0.3)"; g.lineWidth = 5; const az = k.azar(12); for (let i = 0; i < 20 * (1 - prot); i++) { const y = 800 + az() * 900, x = ((az() * 1500 - t * 1500) % 1300 + 1300) % 1300 - 100; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 60, y - 8, x - 140, y + 4); g.stroke(); }
    m.manoLuz(g, 380, 1330, 1.4, 0.7, prot); m.manoLuz(g, 700, 1330, 1.4, -0.7, prot);
  });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
