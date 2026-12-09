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
// «Señor, bendice a cada latino que se levanta de madrugada» Barrido: de madrugada suena el reloj; se sienta en la cama y se
// levanta.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "barrido";
const T0 = f(3).inicio, Tlev = f(3).t("levanta"), Tfin = f(3).t("madrugada");
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-noche", t, T0, Tfin, { oscuro: 0.35, z0: 1.05, z1: 1.12 });
  p.reloj(g, 16 + (t - T0) * 2, 860, 760, 80, 1);
  const w = su(tr(t, Tlev - 0.2, Tlev + 0.4));
  dos(g, w, () => p.el(g, t, 480, 1800, 1.1, { postura: "sentada", silla: false, cara: "cansada", pose: { izq: [-60, 230], der: [60, 230] }, semilla: 7 }), () => p.el(g, t, 480, 1820, 1.1, { cara: k.expresion("cansada", { enojo: 0.25, sonrisa: 0.1 }, w), pose: "abajo", semilla: 7 }));
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
