import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const tenso = (g) => { p.oscuro(g, "#3a1c1c", "#0e0606"); };
const ESP = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { ...p.ESPOSA, ...o, t, esc });
const HIJ = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { ...p.HIJA, ...o, t, esc });
const GRITA = { izq: [-160, 100], der: [260, 20] };
// «…palabras que dijiste en un momento de enojo?» Barrido: de su boca salen palabras como esquirlas rojas que vuelan hacia
// su esposa; ella se tapa la cara y llora.
export const desde = (vv) => vv.frase(1).t("palabras");
export const entrada = "barrido";
const T0 = f(1).t("palabras"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  tenso(g);
  zoomEn(g, 540, 1200, mz(1.05, 1.15, su(tr(t, T0, Tfin))), () => {
    const e = ESP(g, t, 780, 1800, 1.15, { cara: k.expresion("sorpresa", "llora", su(tr(t, T0 + 0.6, Tfin))), pose: k.poseFrente("manos al pecho", "cara en las manos", su(tr(t, T0 + 0.8, Tfin))), giro: -0.4, semilla: 3 });
    const s = p.el(g, t, 300, 1800, 1.15, { cara: { enojo: 1, sonrisa: -0.4 }, habla: 1, pose: GRITA, giro: 0.45, semilla: 2 });
    p.palabrasHirientes(g, t, s.boca[0] + 30, s.boca[1], e.cabeza[0] - 40, e.cabeza[1] + 40, tr(t, T0, Tfin + 0.2), 9);
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
