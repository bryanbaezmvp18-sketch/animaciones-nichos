import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Por esa madre que llora por su hijo,» Barrido al cuarto: el hijo duerme en su silla con el suero; la madre, al lado,
// llora y le cae una lágrima.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "barrido";
const T0 = f(3).inicio, Tfin = f(3).t("ese") - 0.2;
export function dibuja(g, t) {
  p.fondo(g, "cuarto-hospital", t, T0, Tfin, { z0: 1.08, z1: 1.16 });
  k.objeto(g, "suero", 900, 1880, 1.0, { t });
  Q(g, t, M.BATA, 680, 1880, 1.0, { ...M.SILLA_RUEDAS, cara: { cierra: 1 }, pose: "abajo", semilla: 9 });
  const s = Q(g, t, M.MADRE, 300, 1880, 1.15, { cara: "llora", pose: "seca lágrima", giro: 0.4, semilla: 21 });
  if (s) { const [cx, cy] = s.cabeza; p.lagrima(g, cx + 30, cy + 20, cx + 40, cy + 330, tr(t, T0 + 0.4, T0 + 1.6)); }
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
