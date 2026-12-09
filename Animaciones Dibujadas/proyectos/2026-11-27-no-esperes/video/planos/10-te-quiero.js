import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const CEL = { izq: [-40, 150], der: [40, 150] };
// «…o ese simple «te quiero».» Barrido al celular: escribe «Te quiero», duda… y lo borra.
export const desde = (vv) => vv.frase(4).t("simple") - 0.14;
export const entrada = "barrido";
const T0 = f(4).t("simple") - 0.14, Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#1a1626", "#06060a");
  zoomEn(g, 540, 1100, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => p.celularGrande(g, t, 540, 1150, 1.25, "escribe", tr(t, T0 + 0.1, Tfin - 0.05)));
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
