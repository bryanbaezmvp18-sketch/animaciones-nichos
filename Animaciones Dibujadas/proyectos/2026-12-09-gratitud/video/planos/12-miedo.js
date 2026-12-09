import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Y donde haya miedo, nunca me falte la fe.» Fundido: de noche en una tormenta, tiene miedo; enciende una vela entre sus manos y su luz hace retroceder la oscuridad.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "fundido";
const T0 = f(7).inicio, Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.fondo(g, "calle-noche-lluvia", t, T0, Tfin, { z0: 1.12, z1: 1.04, oscuro: 0.45 });
  const fe = ap(t, f(7).t("nunca") - 0.2, f(7).t("fe") + 0.2);
  [[200, 800], [880, 900], [180, 1250], [900, 1300]].forEach(([x, y], i) => p.nubeOscura(g, t, x + (x < 540 ? -1 : 1) * fe * 500, y, 140, 0.95 * (1 - fe), i === 0 ? 0.5 : 0));
  const s = p.mami(g, t, 540, 1820, 1.15, { cara: k.expresion("preocupada", "paz", fe), pose: { izq: [-60, 170], der: [60, 170] }, semilla: 12 });
  m.vela(g, t, 540, (s.manoIzq[1] + s.manoDer[1]) / 2 + 10, 1.3, 1, fe);
  k.luzCalida(g, 540, s.manoIzq[1] - 60, 900, 0.9 * fe);
  p.lluvia(g, t, 1.2 * (1 - 0.6 * fe));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
