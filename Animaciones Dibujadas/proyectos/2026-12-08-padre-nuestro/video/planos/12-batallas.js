import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../padre.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «Tú conoces mis batallas, mis lágrimas» Barrido hacia abajo: en la oficina, carga una pila de cajas, cansada; en «lágrimas» se le escapa una lágrima.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "barrido-abajo";
const T0 = f(8).inicio, Tfin = f(8).t("y");
export function dibuja(g, t) {
  p.fondo(g, "oficina-dia", t, T0, Tfin, { z0: 1.04, z1: 1.14, oscuro: 0.15 });
  const ll = su(tr(t, f(8).t("lagrimas") - 0.2, f(8).t("lagrimas") + 0.3));
  const s = p.ella(g, t, 540, 1820, 1.2, { cara: k.expresion("cansada", "llora", ll), pose: { izq: [-120, 110], der: [120, 110] }, semilla: 12 });
  p.cajas(g, (s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2 + 20, 1.0, 1, 0);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
