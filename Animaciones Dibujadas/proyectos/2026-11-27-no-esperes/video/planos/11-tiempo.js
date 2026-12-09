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
// «Creemos que siempre habrá tiempo…» Zoom: las hojas del calendario vuelan una tras otra, cada vez más deprisa, y el reloj
// corre.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "zoom";
const T0 = f(5).inicio, Tfin = f(5).t("hasta");
export function dibuja(g, t) {
  p.oscuro(g, "#2a2030", "#0a0810");
  p.reloj(g, (t - T0) * 40, 540, 1150, 220, 12);
  p.hojasCalendario(g, t, tr(t, T0 - 0.2, Tfin + 0.4));
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
