import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../noche.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «Tú sabes lo que viví, las dificultades que enfrenté» Fundido: él camina bajo la lluvia por la calle de noche, cargando sus cajas pesadas. La cámara lo acompaña.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "fundido";
const T0 = f(2).inicio, Tfin = f(2).t("esas");
export function dibuja(g, t) {
  p.fondo(g, "calle-noche-lluvia", t, T0, Tfin, { z0: 1.06, z1: 1.14, oscuro: 0.25 });
  const x = mz(420, 640, u(t));
  const s = p.el(g, t, x, 1820, 1.05, { cara: "cansada", pose: { izq: [-120, 120], der: [120, 120] }, paso: t * 5, semilla: 3 });
  p.cajas(g, (s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2 + 20, 0.95, 1, 0);
  p.lluvia(g, t, 1.1);
  p.frio(g, 0.2);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
