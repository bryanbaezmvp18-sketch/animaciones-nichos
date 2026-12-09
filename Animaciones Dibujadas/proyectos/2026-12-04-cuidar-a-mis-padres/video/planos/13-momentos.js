import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «y por los momentos que no supe valorar.» Barrido a una mesa de noche: caen tres fotos de momentos con sus padres; en
// «valorar» pierden el color.
export const desde = (vv) => vv.frase(5).t("y");
export const entrada = "barrido";
const T0 = f(5).t("y"), Tva = f(5).t("valorar"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.fondo(g, "comedor-noche", t, T0, Tfin, { z0: 1.1, z1: 1.18, oscuro: 0.4 });
  const cae = (i) => k.entra(tr(t, T0 + 0.1 + i * 0.3, T0 + 0.5 + i * 0.3));
  const pos = [[300, 1000, -0.15], [760, 1150, 0.12], [480, 1500, 0.05]];
  pos.forEach(([x, y, r], i) => { const c = cae(i); if (c > 0) p.polaroid(g, t, x, mz(y - 700, y, c), 1.25, i, r + (1 - c) * 0.6, c); });
  p.gris(g, su(tr(t, Tva - 0.3, Tva + 0.5)) * 0.9);
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.5 });
}
