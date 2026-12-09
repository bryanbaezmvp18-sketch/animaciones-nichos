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
// «Cambia mi manera de reaccionar, Señor.» Zoom: el fuego rojo de su pecho se vuelve una luz azul tranquila; él respira en paz.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "zoom";
const T0 = f(9).inicio, Tfin = f(10).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#1c2030", "#06060c");
  const c = tr(t, T0 + 0.3, Tfin);
  zoomEn(g, 540, 1100, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const s = p.elCara(g, t, 540, 900, 1.9, { cara: k.expresion({ enojo: 0.5 }, "paz", su(c)), pose: k.poseFrente("abajo", "manos al pecho", su(c)), semilla: 13 });
    p.fuegoPecho(g, t, s.pecho[0], s.pecho[1] - 10, 130, c);
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
