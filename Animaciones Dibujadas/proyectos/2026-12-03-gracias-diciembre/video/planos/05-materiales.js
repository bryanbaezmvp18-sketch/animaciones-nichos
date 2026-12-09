import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const velo = (g, al = 0.7) => { const vg = g.createLinearGradient(0, 0, 0, 640); vg.addColorStop(0, `rgba(16,12,24,${al})`); vg.addColorStop(1, "rgba(16,12,24,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 640); };
// «Señor, hoy no vengo a pedirte cosas materiales.» Destello: flotan dinero, un regalo, un carro y una casa grande; él niega
// con la mano y se desvanecen.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "destello";
const T0 = f(2).inicio, Tmat = f(2).t("materiales"), Tfin = f(2).t("solamente") - 0.14;
export function dibuja(g, t) {
  p.oscuro(g, "#2a2236", "#0c0a12");
  k.luzCalida(g, 540, 900, 800, 0.4);
  p.materiales(g, t, tr(t, Tmat + 0.2, Tfin));
  const no = su(tr(t, Tmat - 0.5, Tmat));
  p.el(g, t, 540, 1880, 1.0, { cara: "paz", pose: k.poseFrente("abajo", { izq: [-122, 272], der: [120 + 30 * Math.sin(t * 10) * no, -40] }, no), semilla: 6 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
