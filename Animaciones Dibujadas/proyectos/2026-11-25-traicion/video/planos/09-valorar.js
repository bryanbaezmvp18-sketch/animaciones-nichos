import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const sepia = (g, a = 0.5) => { g.save(); g.globalCompositeOperation = "color"; g.fillStyle = `rgba(170,120,60,${a})`; g.fillRect(0, 0, 1080, 1920); g.restore(); };
// «Y aunque esa persona no supo valorar tu confianza,» Barrido: el regalo, tirado en el suelo; la amiga se aleja sin mirar.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido";
const T0 = f(7).inicio, Tval = f(7).t("valorar"), Tfin = f(7).t("eso");
export function dibuja(g, t) {
  p.oscuro(g, "#1c1a24", "#06060a");
  zoomEn(g, 540, 1500, mz(1.15, 1.3, su(tr(t, T0, Tfin))), () => {
    const va = su(tr(t, T0, Tfin + 0.4));
    g.save(); g.globalAlpha = 1 - 0.6 * va; p.amiga(g, t, mz(620, 900, va), 1700, mz(0.9, 0.7, va), { cara: "neutra", giro: 0.85, semilla: 3 }); g.restore();
    p.regalo(g, 420, 1770, 1.0, 0.6);
    g.fillStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.ellipse(430, 1820, 110, 18, 0, 0, Math.PI * 2); g.fill();
  });
  p.lluvia(g, t, su(tr(t, Tval - 0.3, Tfin)) * 0.6);
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.4 });
}
