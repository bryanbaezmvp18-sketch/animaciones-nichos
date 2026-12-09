import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as pu from "../puerta.js";
import * as co from "../corazon.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «A veces, Dios permite que alguien se aleje, no para castigarte,» Corte: en el camino de noche, él se aleja; en
// «Dios» baja sobre ella una luz cálida que no castiga: la envuelve.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido";
const T0 = f(5).inicio, Tdios = f(5).t("dios"), Tale = f(5).t("aleje"), Tsino = f(5).t("sino");
const XE = -250;
const cam = (t) => ({ x: mz(-40, 60, su(tr(t, T0, Tsino))), y: pu.yCamino(XE) - 330, z: mz(0.85, 0.8, su(tr(t, T0, Tsino))) });
export function dibuja(g, t) {
  const c = cam(t), luz = su(tr(t, Tdios - 0.1, Tdios + 0.6));
  pu.camino(g, t, c, 0.12, (g) => {
    const xa = mz(XE + 200, XE + 1100, tr(t, T0, Tsino + 0.3)), Pa = k.andando((t - T0) * 6.5);
    g.save(); g.globalAlpha = 1 - su(tr(t, Tale, Tsino)); k.persona(g, xa, pu.yCamino(xa) - k.alturaCadera(Pa) * 0.7, Pa, { esc: 0.7, t, ropa: p.EL, triste: 0 }); g.restore();
    const P = k.conVida(k.postura("de pie", "mira arriba", luz * 0.6), t, 3);
    const s = k.persona(g, XE, pu.yCamino(XE) - k.alturaCadera(P) * 0.8, P, { esc: 0.8, t, triste: 1 - 0.5 * luz });
    k.luzCalida(g, s.cabeza[0], s.cabeza[1] + 80, 520, 0.9 * luz);
  });
  k.rayosLuz(g, t, 540 + (XE - c.x) * c.z, -200, 0, 500, 1500, 0.9 * luz);
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
