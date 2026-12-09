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
// «Recuérdame que ningún éxito vale más que el amor de mi familia.» Barrido: en su escritorio, el trofeo del éxito se apaga y la
// foto de sus padres brilla; él la toma con cariño.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "barrido";
const T0 = f(10).inicio, Texi = f(10).t("exito"), Tamo = f(10).t("amor"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  p.fondo(g, "oficina-noche", t, T0, Tfin, { z0: 1.12, z1: 1.2, oscuro: 0.2 });
  const am = su(tr(t, Tamo - 0.4, Tamo + 0.3));
  const s = p.elCara(g, t, 540, 1000, 1.35, { postura: "sentada", silla: false, cara: k.expresion("neutra", "feliz", am), pose: k.poseFrente({ izq: [-60, 200], der: [60, 200] }, "sostiene", am), luz: am, semilla: 13 });
  g.fillStyle = "#4a2e1e"; g.fillRect(-100, 1400, 1280, 40); g.fillStyle = "#2a1a10"; g.fillRect(-100, 1440, 1280, 600);
  p.trofeo(g, 220, 1395, 0.9, 1 - su(tr(t, Texi + 0.3, Tamo)));
  if (am < 0.5) p.fotoPadres(g, t, 850, 1395, 0.6, su(tr(t, Texi + 0.3, Tamo)));
  else p.fotoPadres(g, t, medio(s)[0], medio(s)[1] - 30, 0.65, 0.8);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
