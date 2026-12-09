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
// «Señor, hoy quiero pedirte algo diferente…» Destello a la capilla: arrodillado bajo la luz del vitral.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "destello";
const T0 = f(4).inicio, Tfin = f(4).t("ayudame");
export function dibuja(g, t) {
  zoomEn(g, 540, 1300, mz(1.15, 1.3, su(tr(t, T0, Tfin))), () => {
    p.capilla(g, t, 1);
    p.el(g, t, 540, 1760, 0.85, { postura: "arrodillada", cara: "ora arriba", pose: "orando", luz: 1, semilla: 8 });
  });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
