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
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «…tuviste que levantarte sin ganas,» Barrido: sentada al borde de la cama, despeinada y sin ganas, al amanecer.
export const desde = (vv) => vv.frase(3).t("levantarte");
export const entrada = "barrido";
const T0 = f(3).t("levantarte"), Tfin = f(3).t("sonreir");
export function dibuja(g, t) {
  zoomEn(g, 540, 1250, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    p.camaNoche(g, t, 0.7);
    p.ella(g, t, 460, 1170, 1.15, { postura: "sentada", silla: false, cara: "cansada", pose: { izq: [-60, 230], der: [60, 230] }, inclina: 0.12, semilla: 5 });
  });
  g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(255,160,100,0.08)"; g.fillRect(0, 0, 1080, 1920); g.restore();
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
