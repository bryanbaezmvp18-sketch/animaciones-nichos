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
// «Señor, en este último mes del año,» Destello: ora junto a una vela, frente al calendario de diciembre.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "destello";
const T0 = f(9).inicio, Tfin = f(9).t("sana");
export function dibuja(g, t) {
  p.fondo(g, "comedor-noche", t, T0, Tfin, { oscuro: 0.35, z0: 1.12, z1: 1.18 });
  p.calendario(g, t, 790, 760, 0.75, { mes: "DICIEMBRE", brillo: 0.5 });
  m.vela(g, t, 300, 1380, 1.4, 1, 1);
  p.el(g, t, 560, 1840, 1.1, { postura: "arrodillada", cara: "ora", pose: "orando", semilla: 20 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
