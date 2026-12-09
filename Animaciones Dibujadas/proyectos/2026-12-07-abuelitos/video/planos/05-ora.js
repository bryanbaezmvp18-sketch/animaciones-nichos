import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
// «Señor, hoy quiero pedirte por esos abuelitos que el mundo parece haber olvidado.» Ora con su rosario junto a la ventana; la luz crece.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "fundido";
const T0 = f(3).inicio, Tfin = f(4).inicio;
export function dibuja(g, t) {
  p.foto(g, "05-ora", tr(t, T0, Tfin), { z0: 1.14, z1: 1.04, y0: 40, y1: 0 }, { t });
  k.rayosLuz(g, t, 900, -100, 0, 700, 1500, 0.35 * su(tr(t, T0, Tfin))); p.polvo(g, t, { x: 820, y: 700 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.3, bokeh: 0.15, vineta: 0.7, aire: 0.5 });
}
