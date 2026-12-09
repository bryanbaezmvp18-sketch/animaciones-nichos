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
// «Piénsalo por un momento…» Destello al primer plano: piensa, con el reloj de la pared avanzando detrás.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "destello";
const T0 = f(2).inicio, Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a2028", "#08060a");
  p.reloj(g, t * 3, 820, 640, 110, 2);
  zoomEn(g, 540, 1000, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => p.ella(g, t, 480, 1000, 2.3, { cara: k.expresion("triste", { triste: 0.5, alza: 0.4 }, 0.6), pose: "manos al pecho", giro: 0.2, semilla: 4 }));
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
