import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Virgencita de Guadalupe,» Destello: la Virgen de Guadalupe, grande, con su resplandor dorado; caen rosas. Golpe de zoom
// en «Guadalupe».
export const desde = (vv) => vv.frase(2).t("virgencita");
export const entrada = "destello";
const T0 = f(2).t("virgencita"), Tgu = f(2).t("guadalupe"), Tfin = f(2).t("porque");
export function dibuja(g, t) {
  const z = k.golpeZoom(t, Tgu, 0.06) * mz(1.08, 1.0, su(tr(t, T0, Tfin)));
  p.zoomEn(g, 540, 1200, z, () => {
    p.fondo(g, "capilla-vitral", t, T0, Tfin, { oscuro: 0.45, z0: 1.15, z1: 1.15 });
    p.virgen(g, t, 540, 1820, 1.2, { cara: "paz" });
  });
  p.lluviaRosas(g, t, su(tr(t, T0, T0 + 0.4)));
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
