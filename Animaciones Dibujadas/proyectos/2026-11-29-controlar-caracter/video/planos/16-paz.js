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
// «Que mis palabras lleven paz y no heridas,» Barrido: le habla a su esposa con dulzura; de su boca salen burbujitas de luz y
// ella sonríe.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "barrido";
const T0 = f(10).inicio, Tpaz = f(10).t("paz"), Tfin = f(10).t("corazon") - 0.2;
export function dibuja(g, t) {
  calido(g);
  zoomEn(g, 540, 1150, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const e = ESP(g, t, 770, 1900, 1.35, { cara: k.expresion("preocupada", "feliz", su(tr(t, Tpaz, Tfin))), pose: "manos al pecho", giro: -0.45, semilla: 3 });
    const s = p.el(g, t, 320, 1900, 1.35, { cara: "sonrie", habla: 0.6, pose: "manos al pecho", giro: 0.45, semilla: 14 });
    p.palabrasPaz(g, t, s.boca[0] + 30, s.boca[1], e.cabeza[0] - 20, e.cabeza[1], tr(t, T0 + 0.2, Tfin + 0.3), 8);
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
