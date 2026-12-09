import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…los momentos hermosos que nos regalas cada día.» Fundido: cierra la laptop y juega con su hijo; ríen entre burbujas de jabón.
export const desde = (vv) => vv.frase(9).t("momentos");
export const entrada = "fundido";
const T0 = f(9).t("momentos"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parque-dia", t, T0, Tfin, { z0: 1.1, z1: 1.04 });
  p.mami(g, t, 380, 1800, 1.05, { cara: "ríe", pose: "brazos abiertos", semilla: 16 });
  p.quien(g, t, p.NINO, 740, 1820, 0.85, { cara: "ríe", pose: "manos al cielo", semilla: 161 });
  p.burbujas(g, t, 540, 1400, tr(t, T0, Tfin + 0.8), 18);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
