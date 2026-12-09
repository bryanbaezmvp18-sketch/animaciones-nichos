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
// «Dame sabiduría para escuchar antes de responder» Barrido: su esposa le habla; él la escucha con atención, en calma.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido";
const T0 = f(7).inicio, Tesc = f(7).t("escuchar"), Tfin = f(7).t("y");
export function dibuja(g, t) {
  calido(g);
  zoomEn(g, 540, 1150, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    ESP(g, t, 760, 1900, 1.35, { cara: "preocupada", habla: 0.8, pose: { izq: [-140, 120], der: [122, 272] }, giro: -0.45, semilla: 3 });
    p.el(g, t, 320, 1900, 1.35, { cara: k.expresion("neutra", { sonrisa: 0.1, triste: 0.2 }, su(tr(t, Tesc - 0.2, Tesc + 0.4))), pose: "manos al pecho", giro: 0.45, semilla: 12 });
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
