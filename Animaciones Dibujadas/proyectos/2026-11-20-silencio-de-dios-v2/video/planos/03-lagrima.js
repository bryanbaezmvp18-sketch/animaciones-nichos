import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import { escenaCuarto, medidas } from "../cuarto.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
// «Has llorado…» Corte: de cerca, su cara, triste; una lágrima le cae a las manos juntas.
const f2 = v.frase(2), T0 = f2.inicio, Tllor = f2.t("llorado"), Tsen = f2.t("senal");
export const desde = (vv) => vv.frase(2).inicio;
const P = k.postura("arrodillada", null, 0, { cuello: 0.4 }), S = medidas(P);
const cam = (t) => ({ x: mz(S.cabeza[0] + 40, S.cabeza[0] + 50, tr(t, T0, Tsen)), y: mz(S.cabeza[1] + 60, S.cabeza[1] + 90, su(tr(t, T0, Tsen))), z: mz(3.0, 3.4, su(tr(t, T0, Tsen))) });
export function dibuja(g, t) {
  const c = cam(t);
  escenaCuarto(g, t, c, { P, triste: 1, lagrima: { u: tr(t, Tllor + 0.05, Tllor + 0.85), de: [S.ojo[0], S.ojo[1] + 14], a: [S.manoA[0] - 4, S.manoA[1] - 40] } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.4 });
}
