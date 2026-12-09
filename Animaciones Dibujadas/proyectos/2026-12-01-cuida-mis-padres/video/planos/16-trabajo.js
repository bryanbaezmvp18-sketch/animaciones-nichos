import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const PA = p.PAPA, MA = p.MAMI;
// «Señor, perdóname por las veces que el trabajo y las preocupaciones me han hecho…» Destello: muy ocupado en su escritorio;
// suena el celular: «Mamá llamando»… y no contesta.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "destello";
const T0 = f(9).inicio, Ttra = f(9).t("trabajo"), Tfin = f(9).t("olvidar");
export function dibuja(g, t) {
  p.fondo(g, "oficina-noche", t, T0, Tfin, { z0: 1.12, z1: 1.18 });
  p.elCara(g, t, 470, 1030, 1.35, { postura: "sentada", silla: false, cara: "cansada", pose: { izq: [-60 + Math.sin(t * 10) * 12, 200], der: [60, 200] }, semilla: 11 });
  g.fillStyle = "#4a2e1e"; g.fillRect(-100, 1400, 1280, 40); g.fillStyle = "#2a1a10"; g.fillRect(-100, 1440, 1280, 600);
  const vib = Math.sin(t * 60) * 5 * (Math.floor(t * 3) % 2);
  p.celularGrande(g, t, 820 + vib, 1250, 0.32, "llamada", 0, "Mamá");
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
