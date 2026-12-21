import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as al from "../alegria.js";
import * as vo from "../volver.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
const piedras = (g, x, y, s, a = 1) => { if (a <= 0.003) return; g.save(); g.globalAlpha *= a; p.piedra(g, x - 70 * s, y, 70 * s, 0.2); p.piedra(g, x + 70 * s, y + 10 * s, 64 * s, -0.3); p.piedra(g, x, y - 90 * s, 72 * s, 0.5); g.restore(); };
// «¡Espera! No te rindas todavía.» Desde el fotograma 0 la cámara entra deprisa al camino con lluvia: ella, de
// rodillas, a punto de rendirse, con la cara entre las manos. En «Espera» baja una mano de luz, destello cálido y
// «¡ESPERA!» enorme; en «No te rindas» la mano se posa en su hombro, para la lluvia y ella levanta la cara con esperanza.
export const desde = () => 0;
export const entrada = "corte";
const Tes = f(1).inicio, Tno = f(2).inicio, Tfin = f(3).inicio;
export function dibuja(g, t) {
  const u = su(tr(t, Tno - 0.2, Tfin - 0.3)), z = mz(1.0, 1.22, k.entra(tr(t, 0, 0.9))) * k.golpeZoom(t, Tes + 0.05, 0.06);
  const X = 540, S = 1880, E = 1.2, cy = p.caraY(p.ELLA, S, E, "arrodillada");
  p.zoomEn(g, 540, 1250, z, () => {
    p.fondo(g, "camino-niebla", t, 0, Tfin, { z0: 1.05, z1: 1.1, oscuro: mz(0.45, 0.05, u), tinte: "120,140,200", tinteAl: mz(0.35, 0, u) });
    k.brillo(g, X, cy - 300, 900, "255,214,150", 0.55 * su(tr(t, Tes, Tes + 0.5)));
    ella(g, t, X, S, E, { postura: "arrodillada", cara: k.expresion("llora", "esperanza", u), pose: k.poseFrente("cara en las manos", "manos al pecho", u), luz: u * 0.7 });
    const bj = su(tr(t, Tes - 0.05, Tno + 0.3));
    m.manoLuz(g, mz(X + 120, X + 150, bj), mz(-250, cy - 130, bj), 1.25, -0.5, su(tr(t, Tes - 0.05, Tes + 0.25)));
  });
  p.lluvia(g, t, 1 - u);
  k.palabraAnimada(g, "¡ESPERA!", 540, 760, t, Tes, { tam: 170, sale: Tno + 0.6 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
