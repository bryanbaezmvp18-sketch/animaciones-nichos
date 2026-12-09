import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as pu from "../puerta.js";
import * as co from "../corazon.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Porque no todas las personas que amas están destinadas a quedarse.» Barrido al camino de día: camina con alguien al
// lado; en «quedarse» esa persona se da la vuelta y se va en la otra dirección.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "barrido";
const T0 = f(6).inicio, Tdes = f(6).t("destinadas"), Tque = f(6).t("quedarse"), Tfin = f(7).inicio;
const xEn = (t) => mz(-400, 250, tr(t, T0, Tfin));
const cam = (t) => { const x = xEn(t); return { x: x - 40, y: pu.yCamino(x) - 300, z: mz(0.95, 0.85, su(tr(t, Tque, Tfin))) }; };
export function dibuja(g, t) {
  const c = cam(t), x = xEn(t), vuelve = t > Tque - 0.25;
  pu.camino(g, t, c, 0.6, (g) => {
    const P = k.andando((t - T0) * 6.5), y = (xx) => pu.yCamino(xx) - k.alturaCadera(P) * 0.8;
    const xb = vuelve ? x - 130 - (t - Tque + 0.25) * 520 : x - 130;
    g.save(); g.globalAlpha = 1 - su(tr(t, Tque + 0.2, Tfin)); k.persona(g, xb, y(xb), k.andando((t - T0) * 6.5 + 0.7), { esc: 0.8, t, ropa: p.EL, mira: vuelve ? -1 : 1, triste: 0 }); g.restore();
    k.persona(g, x, y(x), P, { esc: 0.8, t, triste: 0.6 });
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.45 });
}
