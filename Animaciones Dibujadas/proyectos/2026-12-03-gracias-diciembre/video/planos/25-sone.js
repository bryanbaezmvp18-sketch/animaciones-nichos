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
// «Porque quizás este año no fue como lo soñé,» Destello: en la parada, mira su hoja de «Mis sueños» y los va tachando.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "destello";
const T0 = f(11).inicio, Tson = f(11).t("sone"), Tfin = f(11).t("pero");
export function dibuja(g, t) {
  p.fondo(g, "parada-autobus", t, T0, Tfin, { oscuro: 0.25, z0: 1.15, z1: 1.2, y0: 1050, y1: 1050 });
  const s = p.el(g, t, 360, 1840, 1.05, { cara: k.expresion("neutra", "triste", su(tr(t, Tson - 0.3, Tson + 0.3))), pose: "sostiene", giro: 0.5, semilla: 30 });
  p.suenos(g, t, 760, 1050, 1.0, tr(t, T0 + 0.3, Tson + 0.4));
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
