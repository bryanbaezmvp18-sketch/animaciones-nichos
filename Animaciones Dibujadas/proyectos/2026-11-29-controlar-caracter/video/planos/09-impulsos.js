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
// «Tú conoces mis debilidades, mis impulsos» Barrido: aprieta los puños; el fuego del enojo le sube por el pecho.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido";
const T0 = f(5).inicio, Timp = f(5).t("impulsos"), Tfin = f(5).t("y");
export function dibuja(g, t) {
  tenso(g);
  zoomEn(g, 540, 1300, mz(1.0, 1.1, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Timp, 0.04), () => {
    const s = p.el(g, t, 540, 1800, 1.25, { cara: { enojo: 0.8, sonrisa: -0.3, cierra: 0.3 }, pose: { izq: [-150, 200], der: [150, 200] }, semilla: 10 });
    p.fuegoPecho(g, t, s.pecho[0], s.pecho[1], 110 * (0.6 + 0.4 * su(tr(t, T0, Timp))), 0);
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
