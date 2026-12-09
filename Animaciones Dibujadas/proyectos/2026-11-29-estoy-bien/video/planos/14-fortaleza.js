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
// «No te pido una vida sin problemas, solamente te pido fortaleza para enfrentarlos.» Barrido: levanta una roca enorme; en
// «fortaleza» la luz lo llena y la sostiene sobre los hombros. «FORTALEZA».
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "barrido";
const T0 = f(8).inicio, Tfor = f(8).t("fortaleza"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a2028", "#08060a");
  const u = su(tr(t, Tfor - 0.4, Tfor + 0.4));
  k.rayosLuz(g, t, 540, -200, 0, 700, 1700, 0.7 * u);
  zoomEn(g, 540, 1300, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    const s = p.el(g, t, 540, 1800, 1.15, { cara: k.expresion({ enojo: 0.5, cierra: 0.5 }, "esperanza", u), pose: k.poseFrente("sostiene", "manos al cielo", u), luz: u, semilla: 13 });
    const [mx, my] = medio(s); const rx = mx, ry = mz(my - 40, Math.min(s.manoIzq[1], s.manoDer[1]) - 130, u);
    const rg = g.createRadialGradient(rx - 40, ry - 50, 10, rx, ry, 170); rg.addColorStop(0, "#7a7480"); rg.addColorStop(1, "#3a3440"); g.fillStyle = rg; g.beginPath(); g.ellipse(rx, ry, 190, 140, 0.1, 0, Math.PI * 2); g.fill();
  });
  k.palabraAnimada(g, "FORTALEZA", 540, 700, t, Tfor - 0.05, { tam: 110 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
