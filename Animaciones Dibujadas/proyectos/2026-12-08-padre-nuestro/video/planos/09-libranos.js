import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../padre.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «…y líbranos del mal. Amén.» Fundido: una cúpula de luz baja sobre ella y las nubes oscuras huyen; «AMÉN».
export const desde = (vv) => vv.frase(5).t("y");
export const entrada = "fundido";
const T0 = f(5).t("y"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.fondo(g, "calle-noche-lluvia", t, T0, Tfin, { z0: 1.12, z1: 1.06, oscuro: 0.35 });
  const c = su(tr(t, f(5).t("y"), f(5).t("libranos") + 0.2)), huye = su(tr(t, f(5).t("libranos"), f(5).t("mal") + 0.3));
  [[200, 900], [880, 1000], [260, 1300], [860, 1400]].forEach(([x, y], i) => p.nubeOscura(g, t, x + (x < 540 ? -1 : 1) * huye * 700, y, 110, 0.9 * (1 - huye)));
  p.ella(g, t, 540, 1800, 1.1, { cara: k.expresion("preocupada", "paz", c), pose: k.poseFrente("se abraza", "orando", c), semilla: 7 });
  p.cupula(g, t, 540, 1820, 520, c);
  k.rayosLuz(g, t, 540, -100, 0, 500, 1700, 0.6 * c);
  k.palabraAnimada(g, "AMÉN", 540, 1000, t, f(6).t("amen") - 0.02, { tam: 140 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
