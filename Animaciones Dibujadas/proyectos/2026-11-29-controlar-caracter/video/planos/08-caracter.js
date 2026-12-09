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
// «…ayúdame a controlar mi carácter.» Zoom al primer plano: en su pecho arde un fuego rojo; una mano de luz se posa sobre él
// y el fuego se calma en una luz azul.
export const desde = (vv) => vv.frase(4).t("ayudame");
export const entrada = "zoom";
const T0 = f(4).t("ayudame"), Tcar = f(4).t("caracter"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a1c20", "#080506");
  const calma = tr(t, Tcar - 0.2, Tfin);
  zoomEn(g, 540, 1050, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const s = p.elCara(g, t, 540, 860, 2.1, { cara: k.expresion("ora", "paz", su(calma)), pose: "abajo", semilla: 9 });
    p.fuegoPecho(g, t, s.pecho[0], s.pecho[1] - 20, 130, calma);
    m.manoLuz(g, s.pecho[0] + 20, s.pecho[1] - 200, 0.7, 2.9, su(tr(t, T0, Tcar)));
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
