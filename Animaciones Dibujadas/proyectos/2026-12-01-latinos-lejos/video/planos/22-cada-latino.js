import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Dios bendiga a cada latino que lucha lejos de casa.» Barrido: latinos de todos los oficios (enfermera, cocinero, obrero,
// estudiante, médico) juntos bajo la luz.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "barrido";
const T0 = f(11).inicio, Tben = f(11).t("bendiga"), Tfin = f(12).inicio;
export function dibuja(g, t) {
  p.fondo(g, "iglesia-amanecer", t, T0, Tfin, { z0: 1.05, z1: 1.0, y0: 1050, y1: 1050 });
  k.rayosLuz(g, t, 540, -200, 0, 900, 1700, 0.7 * su(tr(t, Tben - 0.3, Tben + 0.4)));
  const L = [["enfermera", 140, 0.8], ["joven", 330, 0.78], ["medico", 900, 0.82], ["joven-chica", 740, 0.78]];
  L.forEach(([tp, x, e], i) => k.figura(g, x, 1830, { tipo: tp, cara: "feliz", pose: "manos al pecho", giro: x < 540 ? 0.3 : -0.3, t, esc: e, luz: 0.6, semilla: 20 + i }));
  p.el(g, t, 540, 1850, 0.9, { cara: "feliz", pose: "manos al cielo", luz: 1, semilla: 19 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
