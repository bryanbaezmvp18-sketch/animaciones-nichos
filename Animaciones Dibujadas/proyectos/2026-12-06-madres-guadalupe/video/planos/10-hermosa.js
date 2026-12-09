import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Virgencita hermosa,» Zoom: la Virgen, de cerca, con su resplandor; flotan pétalos.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "zoom";
const T0 = f(4).inicio, Tfin = f(4).t("tú");
export function dibuja(g, t) {
  p.fondo(g, "capilla-pueblo", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  p.zoomEn(g, 540, 900, mz(1.35, 1.5, su(tr(t, T0, Tfin))), () => p.virgen(g, t, 540, 1750, 1.0, { cara: "sonrie" }));
  k.particulas(g, t, { tipo: "petalos", n: 26, viento: 0.6 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
