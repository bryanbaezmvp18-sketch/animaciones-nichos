import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «desde lo más profundo de mi corazón.» Zoom a su pecho: un corazón de luz late cada vez más fuerte bajo su mano.
export const desde = (vv) => vv.frase(3).t("desde");
export const entrada = "zoom";
const T0 = f(3).t("desde"), Tco = f(3).t("corazon"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  p.fondo(g, "capilla-vitral", t, T0, Tfin, { z0: 1.3, z1: 1.38, oscuro: 0.45 });
  const s = p.elCara(g, t, 540, 820, 2.3, { cara: "ora", pose: "mano al pecho", semilla: 2, luz: 0.6 });
  const u = su(tr(t, T0, Tco + 0.2)), lat = 1 + 0.12 * Math.max(0, Math.sin(t * 8)) * u;
  k.brillo(g, s.pecho[0] - 40, s.pecho[1] + 40, 520 * u, "255,120,120", 0.6 * u);
  p.corazonLuz(g, s.pecho[0] - 40, s.pecho[1] + 40, 150 * u * lat, { al: u });
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.4 });
}
