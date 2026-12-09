import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Pero escucha esto…» Corte: la máscara se le cae despacio de la cara al suelo, en la oscuridad.
export const desde = (vv) => vv.frase(3).inicio;
const T0 = f(3).inicio, Tfin = f(4).inicio;
const P = k.postura("encorvada"), S = p.medidas(P);
const cam = (t) => { const u = su(tr(t, T0, Tfin)); return { x: mz(S.cabeza[0] + 40, 330, u), y: mz(S.cabeza[1] + 60, 1480, u), z: mz(2.4, 1.8, u) }; };
export function dibuja(g, t) {
  const c = cam(t), u = tr(t, T0 + 0.05, Tfin - 0.25);
  p.escenaCuarto(g, t, c, { P, luna: 0.68, oscuro: 0.35, extra(g, s) {
    const e = su(u), x = mz(s.cabeza[0] + 40, s.cabeza[0] + 190, e), y = mz(s.cabeza[1] + 10, 1620, u * u), rot = mz(-0.05, 1.45, e);
    p.mascara(g, x, y, 0.85, rot, 1);
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.3, aire: 0.6 });
}
